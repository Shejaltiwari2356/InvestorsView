"""
Fact Checker Agent - Pitch Deck Claim Verification
Adapted from Pitch-deck-fact-checker project

Combines analyzer, researcher, and judge agents with LangGraph iterative search.
"""
import os
import json
from typing import List, TypedDict
from google import genai
from langgraph.graph import StateGraph, START, END

from tools.serper_tool import SerperSearchTool
from tools.file_parser import extract_text


class ResearchState(TypedDict):
    """State for the research workflow"""
    claim: str
    context: List[str]
    next_query: str
    iterations: int


class FactChecker:
    """
    Pitch Deck Fact-Checker.
    Extracts claims from documents and verifies them through iterative web research.
    """
    
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY") or os.getenv("GOOGLE_API_KEY")
        self.client = genai.Client(api_key=api_key)
        self.model_id = "gemini-2.0-flash"
        self.search_tool = SerperSearchTool()

    def _extract_claims(self, text: str) -> List[str]:
        """Extract verifiable claims from document text."""
        print("🧠 Analyzer is performing an exhaustive data scan...")
        
        prompt = f"""
        You are a meticulous Forensic Auditor. Extract EVERY SINGLE verifiable factual claim from the text below. 
        Do not summarize. Do not skip data points found in the later parts of the text.

        CATEGORIES TO EXTRACT:
        1. Founding/Historical Facts (Dates, Founders, Original Ideas)
        2. Market & Scale (Number of Cities, Countries, Market Size) 
        3. Financials (Revenue, Funding, Specific App Prices)
        4. Leadership (Current CEO, Board members)

        TEXT:
        {text}

        OUTPUT FORMAT:
        Return ONLY a JSON list of strings. Extract as many as you find (up to 15).
        Example: ["Founded in 2009", "Operates in 70 countries", "CEO is Dara Khosrowshahi"]
        """

        try:
            response = self.client.models.generate_content(
                model=self.model_id, 
                contents=prompt
            )
            
            clean_text = response.text.strip()
            if "```json" in clean_text:
                clean_text = clean_text.split("```json")[1].split("```")[0].strip()

            claims = json.loads(clean_text)
            # Filter for length to ensure we get 'Atoms of Truth'
            return [c for c in claims if len(c) > 10] 
        except Exception as e:
            print(f"❌ Extraction Error: {e}")
            return []

    def _reasoner(self, state: ResearchState) -> dict:
        """Reason about what to search next."""
        print(f"   🧠 Researcher thinking... (Loop {state['iterations'] + 1})")
        prompt = f"""
        Claim: {state['claim']}
        Knowledge so far: {state['context']}

        Task: Provide a Google search query to find more evidence. 
        If you have enough info to verify, respond ONLY with 'FINISH'.
        """
        response = self.client.models.generate_content(model=self.model_id, contents=prompt)
        query = response.text.strip() if response.text else state['claim']
        return {"next_query": query, "iterations": state["iterations"] + 1}

    def _searcher(self, state: ResearchState) -> dict:
        """Execute search and gather evidence."""
        print(f"   🔍 Searching: {state['next_query']}")
        results = self.search_tool.search(state["next_query"])
        evidence = results if results else "No specific evidence found for this query."
        return {"context": state["context"] + [evidence]}

    def _should_continue(self, state: ResearchState) -> str:
        """Decide whether to continue researching."""
        if "FINISH" in state["next_query"].upper() or state["iterations"] >= 3:
            return "end"
        return "continue"

    def _research_claim(self, claim: str) -> str:
        """Build and run the research graph for a single claim."""
        workflow = StateGraph(ResearchState)
        workflow.add_node("reason", self._reasoner)
        workflow.add_node("search", self._searcher)
        workflow.add_edge(START, "reason")
        workflow.add_conditional_edges("reason", self._should_continue, {"continue": "search", "end": END})
        workflow.add_edge("search", "reason")
        
        compiled_graph = workflow.compile()
        result = compiled_graph.invoke({"claim": claim, "context": [], "iterations": 0, "next_query": ""})
        
        full_evidence = "\n\n".join(result["context"])
        return full_evidence if full_evidence.strip() else "No evidence could be gathered."

    def _give_verdict(self, claim: str, evidence: str) -> str:
        """Judge the claim based on gathered evidence."""
        print(f"⚖️ Judge is reviewing evidence for: {claim[:50]}...")
        
        prompt = f"""
        You are an expert Fact-Checker. 
        CLAIM: {claim}
        GATHERED EVIDENCE: {evidence}

        TASK:
        1. Give a Verdict: VERIFIED, INACCURATE, or UNVERIFIABLE.
        2. Give a 2-sentence reasoning.
        3. List specific source links.
        """
        response = self.client.models.generate_content(model=self.model_id, contents=prompt)
        
        if not response.text:
            return f"VERDICT: UNVERIFIABLE\nREASONING: The AI judge was unable to process the evidence for this claim."
            
        return response.text

    def verify(self, file_path: str) -> dict:
        """
        Complete fact-checking pipeline for a document.
        
        Args:
            file_path: Path to PDF or PPTX file
            
        Returns:
            Dictionary with extracted claims and their verdicts
        """
        # Step 1: Extract text from file
        text = extract_text(file_path)
        if not text:
            return {
                "status": "error",
                "message": "No text could be extracted from the file.",
                "claims": []
            }
        
        # Step 2: Extract claims
        claims = self._extract_claims(text)
        print(f"✅ Extracted {len(claims)} claims.")
        
        if not claims:
            return {
                "status": "success",
                "message": "No verifiable claims found in the document.",
                "claims": []
            }
        
        # Step 3: Research and verify each claim
        results = []
        for i, claim in enumerate(claims):
            print(f"--- Processing Claim {i+1}/{len(claims)} ---")
            evidence = self._research_claim(claim)
            verdict = self._give_verdict(claim, evidence)
            results.append({
                "claim": claim,
                "evidence_summary": evidence[:500] + "..." if len(evidence) > 500 else evidence,
                "verdict": verdict
            })
        
        return {
            "status": "success",
            "total_claims": len(claims),
            "results": results
        }

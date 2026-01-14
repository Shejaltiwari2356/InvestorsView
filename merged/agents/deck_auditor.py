"""
Deck Auditor Agent - VC Pitch Deck Analysis
Adapted from Pitch-deck-analyst project

Combines auditor and researcher functionality with LangGraph workflow.
"""
import os
from typing import List, Dict, Any, TypedDict, Annotated
import operator
from langgraph.graph import StateGraph, START, END
from langgraph.types import Send
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import SystemMessage, HumanMessage

from tools.tavily_tool import get_tavily_search_tool
from tools.file_parser import extract_ppt_content, parse_pdf_multimodal


# State definitions for LangGraph
class StartupAnalysis(TypedDict):
    file_path: str
    startup_name: str
    audit_results: str
    market_intel: str
    readiness_score: float


class DeckAuditState(TypedDict):
    input_file_paths: List[str]
    final_analyses: Annotated[List[StartupAnalysis], operator.add]
    comparative_report: str


class DeckAuditor:
    """
    VC Agentic Auditor.
    Analyzes pitch decks for investment killers and market validation.
    """
    
    def __init__(self):
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-pro", 
            google_api_key=os.getenv("GOOGLE_API_KEY")
        )
        self.search = get_tavily_search_tool()
        self._build_graph()

    async def _run_audit(self, slides_content: List[str]) -> str:
        """Audit the deck for investment red flags."""
        context = "\n".join(slides_content)
        prompt = f"Act as a VC Auditor. Find flaws and 'Investment Killers' in this deck:\n\n{context}"
        
        response = await self.llm.ainvoke([
            SystemMessage(content="You are a ruthless but fair VC Partner."),
            HumanMessage(content=prompt)
        ])
        return response.content

    def _run_market_research(self, startup_name: str, context: str) -> str:
        """Perform market research for the startup."""
        query = f"{startup_name} competitors market size trends 2025"
        results = self.search.invoke({"query": query})
        
        if isinstance(results, dict) and 'results' in results:
            report = "### 🌍 Real-Time Market Findings (2025)\n"
            if not results['results']:
                return "No major competitors found in recent 2025 web data."
                
            for res in results['results']:
                title = res.get('title', 'No Title')
                content = res.get('content', 'No Content available')
                url = res.get('url', '#')
                report += f"- **{title}**: {content[:200]}... [Source]({url})\n"
            return report
        elif isinstance(results, list):
            # Handle list response format
            report = "### 🌍 Real-Time Market Findings (2025)\n"
            for res in results[:5]:
                if isinstance(res, dict):
                    report += f"- {res.get('content', str(res))[:200]}...\n"
            return report
        else:
            return f"Market research data: {str(results)[:500]}"

    async def _analyze_startup_node(self, state: StartupAnalysis) -> dict:
        """Node for individual startup analysis."""
        file_path = state["file_path"]
        
        # Check file type for multimodal vs text
        if file_path.lower().endswith(".pdf"):
            content = [await parse_pdf_multimodal(file_path)]
        else:
            content = extract_ppt_content(file_path)
        
        if not content:
            content = ["Unable to extract content from file."]
            
        audit = await self._run_audit(content)
        market = self._run_market_research(state["startup_name"], content[0] if content else "Unknown")
        
        return {
            "final_analyses": [{
                "startup_name": state["startup_name"],
                "audit_results": audit,
                "market_intel": market,
                "readiness_score": 85.0  # Mock score logic
            }]
        }

    def _map_files(self, state: DeckAuditState) -> list:
        """Logic to fan-out (Map) files."""
        paths = state.get("input_file_paths", [])
        if not paths:
            return [Send("create_summary", state)]
            
        return [
            Send("analyze_startup_node", {
                "file_path": f, 
                "startup_name": os.path.basename(f)
            }) for f in paths
        ]

    def _create_summary(self, state: DeckAuditState) -> dict:
        """Node to aggregate results (Reduce)."""
        analyses = state.get("final_analyses", [])
        count = len(analyses)
        
        if count == 0:
            report = "No startups were analyzed. Please upload valid PPTX or PDF files."
        else:
            report = f"Successfully analyzed {count} startup(s). View the details below for specific scores."
        
        return {"comparative_report": report}

    def _build_graph(self):
        """Build the LangGraph workflow."""
        builder = StateGraph(DeckAuditState)
        builder.add_node("analyze_startup_node", self._analyze_startup_node)
        builder.add_node("create_summary", self._create_summary)
        
        builder.add_conditional_edges(START, self._map_files, ["analyze_startup_node", "create_summary"])
        builder.add_edge("analyze_startup_node", "create_summary")
        builder.add_edge("create_summary", END)
        
        self.graph = builder.compile()

    async def audit(self, file_paths: List[str]) -> Dict[str, Any]:
        """
        Run the full deck audit pipeline.
        
        Args:
            file_paths: List of paths to PPTX or PDF files
            
        Returns:
            Dictionary with comparative report and individual analyses
        """
        result = await self.graph.ainvoke({
            "input_file_paths": file_paths, 
            "final_analyses": [],
            "comparative_report": ""
        })
        
        return {
            "status": "success",
            "comparative_report": result.get("comparative_report", ""),
            "analyses": result.get("final_analyses", [])
        }

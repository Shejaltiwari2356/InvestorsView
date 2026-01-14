from langchain_google_genai import ChatGoogleGenerativeAI
from app.schemas.model import MarketAnalysisResponse
from app.tools.search_tool import get_search_tool
from app.agents.researcher import ResearcherAgent

class MarketAnalyst:
    def __init__(self):
        self.llm = ChatGoogleGenerativeAI(model="gemini-2.0-flash", temperature=0)
        self.structured_llm = self.llm.with_structured_output(MarketAnalysisResponse)
        self.search = get_search_tool()
        self.researcher = ResearcherAgent()

    def run(self, company_name: str):
        print(f"🚀 Performing Quant-Driven Analysis for {company_name}...")
        
        # Step 1: Deep Context (History/Business Model)
        deep_context = self.researcher.gather_deep_context(company_name)
        
        # Step 2: NUMERICAL SEARCH (Financials & CAGR)
        # We target specific keywords like 'quarterly report', 'CAGR', 'balance sheet'
        stats_query = f"{company_name} revenue growth, EBITDA margin, ROE, and industry CAGR 2025"
        financial_raw_data = self.search.invoke({"query": stats_query})

        # Step 3: Macro (PESTLE) & Competitors
        pestle_query = f"PESTLE factors affecting {company_name} 2025"
        comp_query = f"top competitors market share vs {company_name} 2025"
        macro_data = self.search.invoke({"query": pestle_query})
        competitor_data = self.search.invoke({"query": comp_query})

        # Step 4: Final Synthesis with Numerical Enforcement
        final_prompt = f"""
        Act as a Quantitative Market Analyst. You are building a high-signal report for {company_name}.
        
        DATA SOURCES:
        - RAW FINANCIALS/STATS: {financial_raw_data}
        - BUSINESS CONTEXT: {deep_context}
        - MACRO ENVIRONMENT: {macro_data}
        - COMPETITION: {competitor_data}

        INSTRUCTIONS:
        1. For the 'financial_kpis' section, provide hard numbers (e.g., '14.5%'). If a specific 
           number is unavailable, provide a conservative estimate based on industry averages 
           and label it as '(est.)'.
        2. Ensure the 'Market CAGR' covers the forecast period starting in 2025.
        3. Use the 'evidence' field in SWOT to cite the specific numerical data points 
           found in the search results.
        """
        
        return self.structured_llm.invoke(final_prompt)
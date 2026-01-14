"""
Company Analysis Agent - 6 Pillar Venture Capital Analysis
Adapted from Company_Agent project
"""
import os
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate

from schemas.company import FullCompanyReport
from tools.tavily_tool import fetch_company_data_parallel


class CompanyAnalysisAgent:
    """
    Lead Venture Capital Analyst Agent.
    Uses Tavily for web research and Gemini 2.5 Pro for synthesis.
    Produces a comprehensive 6-pillar JSON report.
    """
    
    def __init__(self):
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-pro", 
            temperature=0,
            google_api_key=os.getenv("GOOGLE_API_KEY")
        ).with_structured_output(FullCompanyReport)

    async def analyze(self, company_name: str, raw_context: str = None) -> FullCompanyReport:
        """
        Perform full 6-pillar analysis of a company.
        
        Args:
            company_name: Name of the company to analyze
            raw_context: Optional pre-fetched research data. If None, will fetch automatically.
            
        Returns:
            FullCompanyReport with all 6 pillars populated
        """
        # Fetch research data if not provided
        if raw_context is None:
            raw_context = await fetch_company_data_parallel(company_name)
        
        system_prompt = """
        You are a Lead Venture Capital Analyst. Use search data to build a 6-pillar JSON report.
        
        REASONING RULES:
        - BURN RATE: Use headcount to estimate: Burn = Headcount * $10,000/month.
        - VELOCITY: Calculate average gap (months) between funding rounds.
        - RISK: Identify gaps in leadership and signs of employee churn.
        """
        
        prompt = ChatPromptTemplate.from_messages([
            ("system", system_prompt),
            ("human", "Company Name: {company}\n\nSearch Research:\n{data}")
        ])

        chain = prompt | self.llm
        print(f"🧠 Gemini 2.5 Pro is synthesizing report for {company_name}...")
        report = await chain.ainvoke({"company": company_name, "data": raw_context})
        return report

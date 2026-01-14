import os
from pydantic import BaseModel, Field
from typing import List
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate

# --- 6-PILLAR JSON SCHEMA ---

class Pillar1Identity(BaseModel):
    sub_sector: str = Field(description="Specific sub-sector niche")
    value_proposition: str = Field(description="The pain point they solve and 'Why now?'")
    reach: str = Field(description="Legal HQ vs actual operational footprint")

class Pillar2Financials(BaseModel):
    funding_velocity: str = Field(description="Months between funding rounds")
    investor_pedigree: str = Field(description="Tier 1 VCs vs Angel investors")
    burn_estimate: str = Field(description="Estimated monthly burn based on headcount")
    traction_milestones: List[str]

class Pillar3HumanCapital(BaseModel):
    founder_market_fit: str = Field(description="Domain expertise and past exits")
    leadership_gaps: List[str] = Field(description="Missing key C-suite roles")
    sentiment_churn: str = Field(description="Glassdoor or social pulse signals")

class Pillar4Moat(BaseModel):
    ip_audit: str = Field(description="Identified patents or trademarks")
    technical_usp: str = Field(description="Technical 'secret sauce' or proprietary datasets")
    claims: List[str] = Field(description="Quantitative claims found in research")

class Pillar5Momentum(BaseModel):
    partnership_velocity: str = Field(description="Major deals in the last 6 months")
    media_sentiment: str = Field(description="PR news vs independent reviews")
    social_proof: List[str]

class Pillar6Risk(BaseModel):
    negative_signals: List[str] = Field(description="Layoffs, lawsuits, or fines")
    concentration_risk: str = Field(description="Reliance on one major client or provider")

class FullCompanyReport(BaseModel):
    company_name: str
    strategic_identity: Pillar1Identity
    financial_footprint: Pillar2Financials
    human_capital: Pillar3HumanCapital
    product_moat: Pillar4Moat
    momentum: Pillar5Momentum
    risk_assessment: Pillar6Risk

# --- AGENT LOGIC ---

class CompanyAnalysisAgent:
    def __init__(self):
        # UPDATED: Using the stable 2025 Pro model from your list
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-pro", 
            temperature=0,
            google_api_key=os.getenv("GOOGLE_API_KEY")
        ).with_structured_output(FullCompanyReport)

    async def analyze(self, company_name: str, raw_context: str):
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
from pydantic import BaseModel, Field
from typing import List, Optional

# --- Numerical & Financial Sub-Models ---

class FinancialMetrics(BaseModel):
    revenue_growth_yoy: str = Field(description="Year-over-year revenue growth percentage")
    gross_profit_margin: str = Field(description="Gross profit margin percentage")
    ebitda_margin: str = Field(description="EBITDA margin (operational profitability)")
    debt_to_equity: str = Field(description="Total debt relative to shareholder equity")
    return_on_equity_roe: str = Field(description="ROE percentage (efficiency of capital)")

class MarketNumericalData(BaseModel):
    industry_cagr: str = Field(description="Compound Annual Growth Rate of the sector (2025-2030)")
    market_share_percentage: str = Field(description="Company's estimated percentage of the total market")
    avg_customer_acquisition_cost: Optional[str] = Field(description="Estimated cost to acquire a new customer")

# --- Existing Models with Updates ---

class SWOTPoint(BaseModel):
    point: str
    evidence: str

class SWOT(BaseModel):
    strengths: List[SWOTPoint]
    weaknesses: List[SWOTPoint]
    opportunities: List[SWOTPoint]
    threats: List[SWOTPoint]

class PESTLE(BaseModel):
    political: str
    economic: str
    social: str
    technological: str
    legal: str
    environmental: str

class TargetPersona(BaseModel):
    segment_name: str
    pain_points: List[str]
    buying_triggers: str

class CompetitorComparison(BaseModel):
    competitor_name: str
    market_share_estimate: str
    competitive_advantage: str

# --- Main Response Model ---

class MarketAnalysisResponse(BaseModel):
    company_name: str
    sector: str
    estimated_market_cap: str
    financial_kpis: FinancialMetrics  # NEW: Hard numerical data
    market_stats: MarketNumericalData # NEW: Sector-wide numbers
    executive_summary: str
    key_trends: List[str]
    swot_analysis: SWOT
    pestle_analysis: PESTLE
    target_customers: List[TargetPersona]
    competitor_landscape: List[CompetitorComparison]
    recommendation: str
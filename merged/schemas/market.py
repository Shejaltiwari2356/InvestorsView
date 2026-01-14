"""
Market Analysis Schemas - SWOT/PESTLE/Financial Models
Adapted from market-analyst project
"""
from pydantic import BaseModel, Field
from typing import List, Optional


class FinancialMetrics(BaseModel):
    """Numerical financial KPIs"""
    revenue_growth_yoy: str = Field(description="Year-over-year revenue growth percentage")
    gross_profit_margin: str = Field(description="Gross profit margin percentage")
    ebitda_margin: str = Field(description="EBITDA margin (operational profitability)")
    debt_to_equity: str = Field(description="Total debt relative to shareholder equity")
    return_on_equity_roe: str = Field(description="ROE percentage (efficiency of capital)")


class MarketNumericalData(BaseModel):
    """Sector-wide numerical data"""
    industry_cagr: str = Field(description="Compound Annual Growth Rate of the sector (2025-2030)")
    market_share_percentage: str = Field(description="Company's estimated percentage of the total market")
    avg_customer_acquisition_cost: Optional[str] = Field(
        default=None, description="Estimated cost to acquire a new customer"
    )


class SWOTPoint(BaseModel):
    """Single SWOT analysis point with evidence"""
    point: str
    evidence: str


class SWOT(BaseModel):
    """Full SWOT Analysis"""
    strengths: List[SWOTPoint] = Field(default_factory=list)
    weaknesses: List[SWOTPoint] = Field(default_factory=list)
    opportunities: List[SWOTPoint] = Field(default_factory=list)
    threats: List[SWOTPoint] = Field(default_factory=list)


class PESTLE(BaseModel):
    """PESTLE Macro-environment Analysis"""
    political: str = Field(default="")
    economic: str = Field(default="")
    social: str = Field(default="")
    technological: str = Field(default="")
    legal: str = Field(default="")
    environmental: str = Field(default="")


class TargetPersona(BaseModel):
    """Customer segment persona"""
    segment_name: str
    pain_points: List[str] = Field(default_factory=list)
    buying_triggers: str = Field(default="")


class CompetitorComparison(BaseModel):
    """Competitor market comparison"""
    competitor_name: str
    market_share_estimate: str
    competitive_advantage: str


class MarketAnalysisResponse(BaseModel):
    """Complete Market Analysis Report"""
    company_name: str
    sector: str
    estimated_market_cap: str
    financial_kpis: FinancialMetrics
    market_stats: MarketNumericalData
    executive_summary: str
    key_trends: List[str] = Field(default_factory=list)
    swot_analysis: SWOT
    pestle_analysis: PESTLE
    target_customers: List[TargetPersona] = Field(default_factory=list)
    competitor_landscape: List[CompetitorComparison] = Field(default_factory=list)
    recommendation: str

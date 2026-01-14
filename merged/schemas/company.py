"""
Company Analysis Schemas - 6 Pillar Model
Adapted from Company_Agent project
"""
from pydantic import BaseModel, Field
from typing import List


class Pillar1Identity(BaseModel):
    """Strategic Identity - Who they are and why now"""
    sub_sector: str = Field(description="Specific sub-sector niche")
    value_proposition: str = Field(description="The pain point they solve and 'Why now?'")
    reach: str = Field(description="Legal HQ vs actual operational footprint")


class Pillar2Financials(BaseModel):
    """Financial Footprint - Funding and burn analysis"""
    funding_velocity: str = Field(description="Months between funding rounds")
    investor_pedigree: str = Field(description="Tier 1 VCs vs Angel investors")
    burn_estimate: str = Field(description="Estimated monthly burn based on headcount")
    traction_milestones: List[str] = Field(default_factory=list)


class Pillar3HumanCapital(BaseModel):
    """Human Capital - Team strength and gaps"""
    founder_market_fit: str = Field(description="Domain expertise and past exits")
    leadership_gaps: List[str] = Field(default_factory=list, description="Missing key C-suite roles")
    sentiment_churn: str = Field(description="Glassdoor or social pulse signals")


class Pillar4Moat(BaseModel):
    """Product Moat - Defensibility analysis"""
    ip_audit: str = Field(description="Identified patents or trademarks")
    technical_usp: str = Field(description="Technical 'secret sauce' or proprietary datasets")
    claims: List[str] = Field(default_factory=list, description="Quantitative claims found in research")


class Pillar5Momentum(BaseModel):
    """Market Momentum - Growth signals"""
    partnership_velocity: str = Field(description="Major deals in the last 6 months")
    media_sentiment: str = Field(description="PR news vs independent reviews")
    social_proof: List[str] = Field(default_factory=list)


class Pillar6Risk(BaseModel):
    """Risk Assessment - Red flags and concerns"""
    negative_signals: List[str] = Field(default_factory=list, description="Layoffs, lawsuits, or fines")
    concentration_risk: str = Field(description="Reliance on one major client or provider")


class FullCompanyReport(BaseModel):
    """Complete 6-Pillar Company Analysis Report"""
    company_name: str
    strategic_identity: Pillar1Identity
    financial_footprint: Pillar2Financials
    human_capital: Pillar3HumanCapital
    product_moat: Pillar4Moat
    momentum: Pillar5Momentum
    risk_assessment: Pillar6Risk

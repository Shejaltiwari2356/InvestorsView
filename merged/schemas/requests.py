"""
API Request Schemas
"""
from pydantic import BaseModel, Field


class CompanyAnalysisRequest(BaseModel):
    """Request for company analysis endpoint"""
    company_name: str = Field(..., description="Name of the company to analyze")


class CompetitorDiscoveryRequest(BaseModel):
    """Request for competitor discovery endpoint"""
    project_name: str = Field(..., description="Name of the project/company to find competitors for")


class MarketAnalysisRequest(BaseModel):
    """Request for market analysis endpoint"""
    company_name: str = Field(..., description="Name of the company for market analysis")

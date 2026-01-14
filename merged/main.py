"""
Investor Intelligence Suite - Unified API Server
Consolidates all 5 agent services into a single FastAPI application.

Endpoints:
- /company/analyze     : 6-pillar company analysis
- /competitor/discover : Competitor discovery and analysis  
- /deck/audit          : Pitch deck VC audit (file upload)
- /fact-check/verify   : Claim verification (file upload)
- /market/analyze      : SWOT/PESTLE market analysis
"""
import os
import shutil
import uvicorn
from fastapi import FastAPI, HTTPException, UploadFile, File, Query
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from typing import List

# Load environment variables
load_dotenv()

# Import agents
from agents.company_agent import CompanyAnalysisAgent
from agents.competitor_agent import CompetitorDiscoveryAgent
from agents.deck_auditor import DeckAuditor
from agents.fact_checker import FactChecker
from agents.market_analyst import MarketAnalyst

# Import schemas
from schemas.requests import CompanyAnalysisRequest, CompetitorDiscoveryRequest

# Initialize FastAPI app
app = FastAPI(
    title="Investor Intelligence Suite",
    description="Unified API for Company Analysis, Competitor Discovery, Deck Auditing, Fact Checking, and Market Analysis",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize agents (singleton pattern for efficiency)
company_agent = CompanyAnalysisAgent()
competitor_agent = CompetitorDiscoveryAgent()
deck_auditor = DeckAuditor()
fact_checker = FactChecker()
market_analyst = MarketAnalyst()

# Ensure upload directory exists
UPLOAD_DIR = "data/uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


# ============================================================================
# Health Check
# ============================================================================

@app.get("/")
def health_check():
    """Returns the status of the API and available agents."""
    return {
        "status": "online",
        "service": "Investor Intelligence Suite",
        "agents": ["company", "competitor", "deck", "fact-check", "market"],
        "docs": "/docs"
    }


# ============================================================================
# Company Analysis Endpoint
# ============================================================================

@app.post("/company/analyze")
async def analyze_company(request: CompanyAnalysisRequest):
    """
    Perform 6-pillar venture capital analysis on a company.
    
    Returns comprehensive analysis including:
    - Strategic Identity
    - Financial Footprint
    - Human Capital
    - Product Moat
    - Momentum
    - Risk Assessment
    """
    if not request.company_name:
        raise HTTPException(status_code=400, detail="Company name is required")

    try:
        report = await company_agent.analyze(company_name=request.company_name)
        return report
    except Exception as e:
        print(f"❌ Company Analysis Error: {e}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


# ============================================================================
# Competitor Discovery Endpoint
# ============================================================================

@app.post("/competitor/discover")
async def discover_competitors(request: CompetitorDiscoveryRequest):
    """
    Discover and analyze competitors for a project/company.
    
    Returns:
    - List of identified competitors
    - Full 6-pillar analysis for each competitor
    """
    if not request.project_name:
        raise HTTPException(status_code=400, detail="Project name is required")

    try:
        result = await competitor_agent.discover_and_analyze(request.project_name)
        return result
    except Exception as e:
        print(f"❌ Competitor Discovery Error: {e}")
        raise HTTPException(status_code=500, detail=f"Discovery failed: {str(e)}")


# ============================================================================
# Deck Audit Endpoint
# ============================================================================

@app.post("/deck/audit")
async def audit_deck(files: List[UploadFile] = File(...)):
    """
    Audit pitch deck(s) for investment readiness.
    
    Accepts PPTX or PDF files.
    
    Returns:
    - Comparative report across all decks
    - Individual audit results with investment killers
    - Market intelligence for each startup
    """
    if not files:
        raise HTTPException(status_code=400, detail="At least one file is required")

    try:
        # Save uploaded files
        file_paths = []
        for file in files:
            if not file.filename.lower().endswith(('.pptx', '.pdf')):
                raise HTTPException(
                    status_code=400, 
                    detail=f"Unsupported file type: {file.filename}. Only PPTX and PDF are supported."
                )
            
            file_path = os.path.join(UPLOAD_DIR, file.filename)
            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(file.file, buffer)
            file_paths.append(file_path)

        # Run audit
        result = await deck_auditor.audit(file_paths)
        
        # Cleanup uploaded files
        for path in file_paths:
            try:
                os.remove(path)
            except:
                pass
                
        return result
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Deck Audit Error: {e}")
        raise HTTPException(status_code=500, detail=f"Audit failed: {str(e)}")


# ============================================================================
# Fact Check Endpoint
# ============================================================================

@app.post("/fact-check/verify")
async def verify_facts(file: UploadFile = File(...)):
    """
    Extract and verify claims from a pitch deck.
    
    Accepts PPTX or PDF files.
    
    Returns:
    - List of extracted claims
    - Verification verdict for each (VERIFIED, INACCURATE, UNVERIFIABLE)
    - Evidence summaries with source links
    """
    if not file.filename.lower().endswith(('.pptx', '.pdf')):
        raise HTTPException(
            status_code=400, 
            detail=f"Unsupported file type. Only PPTX and PDF are supported."
        )

    try:
        # Save uploaded file
        file_path = os.path.join(UPLOAD_DIR, file.filename)
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Run fact check
        result = fact_checker.verify(file_path)
        
        # Cleanup
        try:
            os.remove(file_path)
        except:
            pass
            
        return result
    except HTTPException:
        raise
    except Exception as e:
        print(f"❌ Fact Check Error: {e}")
        raise HTTPException(status_code=500, detail=f"Verification failed: {str(e)}")


# ============================================================================
# Market Analysis Endpoint
# ============================================================================

@app.get("/market/analyze")
async def analyze_market(name: str = Query(..., description="Company name for market analysis")):
    """
    Perform quantitative market analysis with SWOT/PESTLE framework.
    
    Returns:
    - Financial KPIs (Revenue Growth, EBITDA, ROE, etc.)
    - Market statistics (CAGR, Market Share)
    - SWOT Analysis with evidence
    - PESTLE Macro Analysis
    - Competitor Landscape
    - Investment Recommendation
    """
    if not name:
        raise HTTPException(status_code=400, detail="Company name is required")

    try:
        result = market_analyst.analyze(name)
        return result
    except Exception as e:
        print(f"❌ Market Analysis Error: {e}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


# ============================================================================
# Run Server
# ============================================================================

if __name__ == "__main__":
    print("🚀 Starting Investor Intelligence Suite...")
    print("📚 API Documentation available at: http://localhost:8000/docs")
    uvicorn.run(app, host="0.0.0.0", port=8000)

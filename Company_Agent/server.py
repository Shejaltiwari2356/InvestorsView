import os
import uvicorn
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv

# Importing modular components using your specific folder names
# Pylance should resolve these if the correct interpreter is selected
from tools.researcher import fetch_company_data_parallel
from agents.company_agent import CompanyAnalysisAgent

# Load environment variables (API Keys)
load_dotenv()

app = FastAPI(
    title="Company Intelligence API",
    description="Stateless API to analyze companies across 6 pillars using Gemini and Tavily."
)

# Simplified request model
class AnalysisRequest(BaseModel):
    company_name: str

# Initialize the agent once to save resources
analyst = CompanyAnalysisAgent()

@app.get("/")
def health_check():
    """Returns the status of the API."""
    return {"status": "online", "agent": "Company Analyst Ready"}

@app.post("/analyze")
async def analyze_company(request: AnalysisRequest):
    """
    Main endpoint for 'on the go' analysis.
    Takes a company name and returns a full 6-pillar JSON report.
    """
    if not request.company_name:
        raise HTTPException(status_code=400, detail="Company name is required")

    try:
        # STEP 1: Async Scraping (On the go)
        # Uses parallel Tavily searches to gather multi-pillar context
        web_data = await fetch_company_data_parallel(request.company_name)

        # STEP 2: Gemini Synthesis
        # Processes raw search results into structured JSON
        report = await analyst.analyze(
            company_name=request.company_name,
            raw_context=web_data
        )

        # FastAPI automatically serializes the Pydantic object to JSON
        return report

    except Exception as e:
        print(f"❌ Server Error: {e}")
        raise HTTPException(
            status_code=500, 
            detail=f"An error occurred during analysis: {str(e)}"
        )

if __name__ == "__main__":
    # Runs the server locally on port 8000
    # Access API docs at http://localhost:8000/docs
    uvicorn.run(app, host="0.0.0.0", port=8000)
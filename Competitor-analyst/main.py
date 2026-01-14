import uvicorn
import asyncio
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from dotenv import load_dotenv

# Internal imports
from agents.discovery_agent import CompetitorDiscoveryAgent
from tools.serper_tool import SerperDiscoveryTool
from tools.api_client import AnalysisClient

load_dotenv()

app = FastAPI(title="Competitor Intelligence Orchestrator")

class OrchestratorRequest(BaseModel):
    project_name: str

# Initialize Components
discovery_tool = SerperDiscoveryTool()
discovery_agent = CompetitorDiscoveryAgent()
analysis_client = AnalysisClient()

@app.post("/discover-and-analyze")
async def run_competitor_analysis(request: OrchestratorRequest):
    if not request.project_name:
        raise HTTPException(status_code=400, detail="Project name is required")

    try:
        # 1. Search for potential competitors
        search_data = await discovery_tool.get_competitors_search(request.project_name)
        
        # 2. Extract specific names using Gemini 2.0 Flash
        competitor_names = await discovery_agent.identify_names(request.project_name, search_data)
        
        # 3. Call your existing project API for each competitor in parallel
        tasks = [analysis_client.call_existing_analysis(name) for name in competitor_names]
        full_reports = await asyncio.gather(*tasks)

        return {
            "status": "success",
            "searched_for": request.project_name,
            "competitors_identified": competitor_names,
            "detailed_analysis": full_reports
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)
from fastapi import FastAPI, HTTPException
from dotenv import load_dotenv
from app.agents.market_analyst import MarketAnalyst
from app.schemas.model import MarketAnalysisResponse

load_dotenv()

app = FastAPI(title="Intelligence Engine v2")
analyst = MarketAnalyst()

@app.get("/analyze", response_model=MarketAnalysisResponse)
async def analyze_company(name: str):
    try:
        return analyst.run(name)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
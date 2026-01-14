import os
import asyncio
import requests

class AnalysisClient:
    def __init__(self):
        # This points to your first project's /analyze endpoint
        self.endpoint = os.getenv("EXISTING_API_URL", "http://localhost:8000/analyze")

    async def call_existing_analysis(self, company_name: str):
        payload = {"company_name": company_name}
        try:
            print(f"📡 Requesting analysis for: {company_name}")
            response = await asyncio.to_thread(
                requests.post, self.endpoint, json=payload, timeout=90
            )
            if response.status_code == 200:
                return response.json()
            else:
                return {"error": f"Status {response.status_code}", "company": company_name}
        except Exception as e:
            return {"error": str(e), "company": company_name}
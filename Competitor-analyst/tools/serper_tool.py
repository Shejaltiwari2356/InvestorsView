import os
import json
import asyncio
import requests

class SerperDiscoveryTool:
    def __init__(self):
        self.api_key = os.getenv("SERPER_API_KEY")
        self.url = "https://google.serper.dev/search"
        self.headers = {
            'X-API-KEY': self.api_key,
            'Content-Type': 'application/json'
        }

    async def get_competitors_search(self, project_name: str):
        query = f"top direct competitors and market alternatives for {project_name} 2024 2025"
        payload = json.dumps({"q": query, "num": 10})
        
        response = await asyncio.to_thread(
            requests.post, self.url, headers=self.headers, data=payload
        )
        
        if response.status_code == 200:
            results = response.json().get('organic', [])
            return "\n".join([f"- {r.get('title')}: {r.get('snippet')}" for r in results])
        return ""
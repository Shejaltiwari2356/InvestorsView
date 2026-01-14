"""
Serper Search Tool - Google search via Serper API
Used by: Competitor Agent, Fact Checker
"""
import os
import json
import asyncio
import requests


class SerperSearchTool:
    """Serper.dev Google Search API wrapper"""
    
    def __init__(self):
        self.api_key = os.getenv("SERPER_API_KEY")
        self.url = "https://google.serper.dev/search"
        self.headers = {
            'X-API-KEY': self.api_key,
            'Content-Type': 'application/json'
        }

    async def search_competitors(self, project_name: str) -> str:
        """
        Search for competitors of a project/company.
        Returns formatted search results.
        """
        query = f"top direct competitors and market alternatives for {project_name} 2024 2025"
        payload = json.dumps({"q": query, "num": 10})
        
        response = await asyncio.to_thread(
            requests.post, self.url, headers=self.headers, data=payload
        )
        
        if response.status_code == 200:
            results = response.json().get('organic', [])
            return "\n".join([f"- {r.get('title')}: {r.get('snippet')}" for r in results])
        return ""

    def search(self, query: str, num_results: int = 5) -> str:
        """
        Synchronous search for fact verification.
        Returns formatted snippets with source links.
        """
        payload = json.dumps({"q": query, "num": num_results})
        
        try:
            response = requests.post(self.url, headers=self.headers, data=payload)
            response.raise_for_status()
            results = response.json()
            
            snippets = []
            for item in results.get('organic', []):
                snippets.append(f"Source: {item.get('link')}\nInfo: {item.get('snippet')}")
            
            return "\n\n".join(snippets) if snippets else "No results found."
        except Exception as e:
            return f"Search Error: {str(e)}"

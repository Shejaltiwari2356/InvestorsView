import os
import asyncio
from tavily import AsyncTavilyClient

async def fetch_company_data_parallel(company_name: str):
    """
    Executes 3 parallel searches to gather multi-pillar data 
    without hitting query character limits.
    """
    client = AsyncTavilyClient(api_key=os.getenv("TAVILY_API_KEY"))
    
    # Targeted queries for different pillars
    queries = [
        f"{company_name} official mission niche sub-sector HQ operational reach",
        f"{company_name} funding rounds history investors series list 2024 2025",
        f"{company_name} recent layoffs lawsuits news technical USP patents"
    ]
    
    print(f"📡 Parallel scraping started for: {company_name}")
    
    # Run all 3 queries simultaneously
    tasks = [client.search(query=q, search_depth="advanced", max_results=4) for q in queries]
    results = await asyncio.gather(*tasks)
    
    # Combine the results into a single context string for Gemini
    combined_context = "\n".join([str(res) for res in results])
    return combined_context
"""
Tavily Search Tool - Web research via Tavily API
Used by: Company Agent, Market Analyst
"""
import os
import asyncio
from tavily import AsyncTavilyClient
from langchain_community.tools.tavily_search import TavilySearchResults


async def fetch_company_data_parallel(company_name: str) -> str:
    """
    Executes 3 parallel searches to gather multi-pillar data
    without hitting query character limits.
    Used by Company Agent for comprehensive research.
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
    
    # Combine the results into a single context string
    combined_context = "\n".join([str(res) for res in results])
    return combined_context


def get_tavily_search_tool():
    """
    Returns a LangChain TavilySearchResults tool for ad-hoc searches.
    Used by Market Analyst for financial and competitive data.
    """
    return TavilySearchResults(k=5, search_depth="advanced")

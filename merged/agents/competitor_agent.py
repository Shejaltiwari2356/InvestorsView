"""
Competitor Discovery Agent - Find and analyze competitors
Adapted from Competitor-analyst project

Key improvement: Calls CompanyAnalysisAgent directly instead of HTTP,
eliminating the need for a separate server.
"""
import os
import asyncio
from typing import List
from pydantic import BaseModel, Field
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate

from tools.serper_tool import SerperSearchTool
from agents.company_agent import CompanyAnalysisAgent


class CompetitorList(BaseModel):
    """List of discovered competitor names"""
    competitors: List[str] = Field(description="List of top 3-5 direct competitor company names")


class CompetitorDiscoveryAgent:
    """
    Competitive Intelligence Researcher.
    Discovers competitors using Serper, then analyzes each using CompanyAnalysisAgent.
    """
    
    def __init__(self):
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.0-flash", 
            temperature=0.1,
            google_api_key=os.getenv("GOOGLE_API_KEY")
        ).with_structured_output(CompetitorList)
        
        self.search_tool = SerperSearchTool()
        self.company_agent = CompanyAnalysisAgent()

    async def identify_names(self, project_name: str, search_context: str) -> List[str]:
        """Extract competitor names from search results using Gemini."""
        system_prompt = """
        You are a Competitive Intelligence Researcher. 
        Based on the provided search results, extract a clean list of the top 4 direct competitors for the project.
        Only provide the official company names.
        """
        prompt = ChatPromptTemplate.from_messages([
            ("system", system_prompt),
            ("human", f"Project: {project_name}\n\nSearch Context:\n{search_context}")
        ])
        
        chain = prompt | self.llm
        result = await chain.ainvoke({})
        return result.competitors

    async def discover_and_analyze(self, project_name: str) -> dict:
        """
        Complete competitor discovery and analysis pipeline.
        
        Args:
            project_name: Name of the project/company to find competitors for
            
        Returns:
            Dictionary with competitors identified and their full analysis reports
        """
        # Step 1: Search for potential competitors
        print(f"🔍 Searching for competitors of {project_name}...")
        search_data = await self.search_tool.search_competitors(project_name)
        
        # Step 2: Extract specific names using Gemini
        competitor_names = await self.identify_names(project_name, search_data)
        print(f"📋 Identified competitors: {competitor_names}")
        
        # Step 3: Analyze each competitor in parallel (direct call, no HTTP)
        tasks = [self.company_agent.analyze(name) for name in competitor_names]
        full_reports = await asyncio.gather(*tasks, return_exceptions=True)
        
        # Handle any errors gracefully
        processed_reports = []
        for name, report in zip(competitor_names, full_reports):
            if isinstance(report, Exception):
                processed_reports.append({"error": str(report), "company": name})
            else:
                processed_reports.append(report.model_dump() if hasattr(report, 'model_dump') else report)

        return {
            "status": "success",
            "searched_for": project_name,
            "competitors_identified": competitor_names,
            "detailed_analysis": processed_reports
        }

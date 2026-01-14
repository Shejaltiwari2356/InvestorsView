import os
from typing import List
from pydantic import BaseModel, Field
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate

class CompetitorList(BaseModel):
    competitors: List[str] = Field(description="List of top 3-5 direct competitor company names")

class CompetitorDiscoveryAgent:
    def __init__(self):
        self.llm = ChatGoogleGenerativeAI(
            model="gemini-2.0-flash", 
            temperature=0.1,
            google_api_key=os.getenv("GOOGLE_API_KEY")
        ).with_structured_output(CompetitorList)

    async def identify_names(self, project_name: str, search_context: str):
        system_prompt = """
        You are a Competitive Intelligence Researcher. 
        Based on the provided search results, extract a clean list of the top 4 direct competitors for the project.
        Only provide the official company names.
        """
        prompt = ChatPromptTemplate.from_messages([
            ("system", system_prompt),
            ("human", f"Project: {project_name}\n\nSearch Context:\n{search_context}")
        ])
        
        # Simple invoke since structured output handles the parsing
        chain = prompt | self.llm
        result = await chain.ainvoke({})
        return result.competitors
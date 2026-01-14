from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from app.tools.search_tool import get_search_tool

class ResearcherAgent:
    def __init__(self):
        self.llm = ChatGoogleGenerativeAI(model="gemini-2.0-flash", temperature=0.1)
        self.search = get_search_tool()

    def gather_deep_context(self, topic: str):
        # Broad search for history and technical depth
        search_data = self.search.invoke({"query": f"{topic} company history, business model, and technical innovations"})
        
        # FIX: We use {context} as a variable to avoid curly brace parsing errors
        prompt = ChatPromptTemplate.from_messages([
            ("system", "You are a Technical Business Researcher. Summarize the provided data into a concise technical briefing. Focus on the 'How' and 'Why' of their business."),
            ("human", "Research Data: {context}")
        ])
        
        chain = prompt | self.llm
        return chain.invoke({"context": search_data}).content
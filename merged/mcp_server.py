import asyncio
import json
import logging
import os
from typing import Any, Dict, List, Optional
from datetime import datetime

from mcp.server import Server
from mcp.server.models import InitializationOptions
from mcp.server.stdio import stdio_server
from mcp.types import (
    Resource,
    Tool,
    TextContent,
    ImageContent,
    EmbeddedResource,
)

# Import local agents
from agents.company_agent import CompanyAnalysisAgent
from agents.competitor_agent import CompetitorDiscoveryAgent
from agents.deck_auditor import DeckAuditor
from agents.fact_checker import FactChecker
from agents.market_analyst import MarketAnalyst

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def safe_json_serialize(obj):
    """Safely serialize objects to JSON, handling Pydantic models and other complex types."""
    if hasattr(obj, 'dict'):
        return obj.dict()
    elif hasattr(obj, 'model_dump'):
        return obj.model_dump()
    elif hasattr(obj, '__dict__'):
        return obj.__dict__
    elif isinstance(obj, (list, tuple)):
        return [safe_json_serialize(item) for item in obj]
    elif isinstance(obj, dict):
        return {key: safe_json_serialize(value) for key, value in obj.items()}
    else:
        return obj

class InvestorIntelligenceMCPServer:
    def __init__(self):
        # Initialize local agents only
        
        # Initialize local agents
        self.company_agent = CompanyAnalysisAgent()
        self.competitor_agent = CompetitorDiscoveryAgent()
        self.deck_auditor = DeckAuditor()
        self.fact_checker = FactChecker()
        self.market_analyst = MarketAnalyst()
        
        self.server = Server("investor-intelligence")
        self._setup_tools()
        self._setup_resources()

    def _setup_tools(self):
        """Register MCP tools for local agent interactions."""
        
        @self.server.list_tools()
        async def handle_list_tools() -> List[Tool]:
            return [
                Tool(
                    name="analyze_company",
                    description="Perform 6-pillar venture capital analysis on a company",
                    inputSchema={
                        "type": "object",
                        "properties": {
                            "company_name": {
                                "type": "string",
                                "description": "Name of the company to analyze"
                            }
                        },
                        "required": ["company_name"]
                    }
                ),
                Tool(
                    name="discover_competitors",
                    description="Discover and analyze competitors for a project/company",
                    inputSchema={
                        "type": "object",
                        "properties": {
                            "project_name": {
                                "type": "string",
                                "description": "Name of the project/company for competitor analysis"
                            }
                        },
                        "required": ["project_name"]
                    }
                ),
                Tool(
                    name="audit_pitch_deck",
                    description="Audit pitch deck files for investment readiness",
                    inputSchema={
                        "type": "object",
                        "properties": {
                            "file_paths": {
                                "type": "array",
                                "items": {"type": "string"},
                                "description": "Paths to pitch deck files (PPTX or PDF)"
                            }
                        },
                        "required": ["file_paths"]
                    }
                ),
                Tool(
                    name="verify_facts",
                    description="Extract and verify claims from a pitch deck file",
                    inputSchema={
                        "type": "object",
                        "properties": {
                            "file_path": {
                                "type": "string",
                                "description": "Path to pitch deck file (PPTX or PDF)"
                            }
                        },
                        "required": ["file_path"]
                    }
                ),
                Tool(
                    name="analyze_market",
                    description="Perform quantitative market analysis with SWOT/PESTLE framework",
                    inputSchema={
                        "type": "object",
                        "properties": {
                            "company_name": {
                                "type": "string",
                                "description": "Company name for market analysis"
                            }
                        },
                        "required": ["company_name"]
                    }
                ),
                Tool(
                    name="get_agent_status",
                    description="Get status and health of all investment analysis agents",
                    inputSchema={
                        "type": "object",
                        "properties": {},
                        "additionalProperties": False
                    }
                )
            ]

        @self.server.call_tool()
        async def handle_call_tool(name: str, arguments: Dict[str, Any]) -> List[TextContent]:
            try:
                if name == "analyze_company":
                    return await self._analyze_company(arguments)
                elif name == "discover_competitors":
                    return await self._discover_competitors(arguments)
                elif name == "audit_pitch_deck":
                    return await self._audit_pitch_deck(arguments)
                elif name == "verify_facts":
                    return await self._verify_facts(arguments)
                elif name == "analyze_market":
                    return await self._analyze_market(arguments)
                elif name == "get_agent_status":
                    return await self._get_agent_status(arguments)
                else:
                    raise ValueError(f"Unknown tool: {name}")
            except Exception as e:
                logger.error(f"Error in tool {name}: {e}")
                return [TextContent(type="text", text=f"Error: {str(e)}")]

    def _setup_resources(self):
        """Setup MCP resources for agent status and configuration."""
        
        @self.server.list_resources()
        async def handle_list_resources() -> List[Resource]:
            return [
                Resource(
                    uri="investor://agents/status",
                    name="Agent Status",
                    description="Status and configuration of all investment agents",
                    mimeType="application/json"
                ),
                Resource(
                    uri="investor://agents/capabilities",
                    name="Agent Capabilities",
                    description="Detailed capabilities of each investment agent",
                    mimeType="application/json"
                )
            ]

        @self.server.read_resource()
        async def handle_read_resource(uri: str) -> str:
            if uri == "investor://agents/status":
                status_data = {
                    "agents": {
                        "company_agent": {"status": "active", "type": "6-pillar analysis"},
                        "competitor_agent": {"status": "active", "type": "competitor discovery"},
                        "deck_auditor": {"status": "active", "type": "pitch deck audit"},
                        "fact_checker": {"status": "active", "type": "claim verification"},
                        "market_analyst": {"status": "active", "type": "market analysis"}
                    },
                    "server_info": {
                        "name": "investor-intelligence",
                        "version": "1.0.0",
                        "timestamp": datetime.now().isoformat()
                    }
                }
                return json.dumps(safe_json_serialize(status_data), indent=2, default=str)
            elif uri == "investor://agents/capabilities":
                capabilities_data = {
                    "company_agent": {
                        "analysis_pillars": ["Strategic Identity", "Financial Footprint", "Human Capital", "Product Moat", "Momentum", "Risk Assessment"],
                        "input": "company_name",
                        "output": "comprehensive_analysis_report"
                    },
                    "competitor_agent": {
                        "capabilities": ["competitor_discovery", "competitive_analysis", "market_positioning"],
                        "input": "project_name",
                        "output": "competitor_landscape_report"
                    },
                    "deck_auditor": {
                        "supported_formats": ["PPTX", "PDF"],
                        "analysis_type": "investment_readiness_audit",
                        "output": "audit_report_with_recommendations"
                    },
                    "fact_checker": {
                        "supported_formats": ["PPTX", "PDF"],
                        "verification_types": ["VERIFIED", "INACCURATE", "UNVERIFIABLE"],
                        "output": "claim_verification_report"
                    },
                    "market_analyst": {
                        "frameworks": ["SWOT", "PESTLE"],
                        "metrics": ["Revenue Growth", "EBITDA", "ROE", "Market Share", "CAGR"],
                        "output": "market_analysis_with_investment_recommendation"
                    }
                }
                return json.dumps(safe_json_serialize(capabilities_data), indent=2, default=str)
            else:
                raise ValueError(f"Unknown resource: {uri}")

    async def _analyze_company(self, arguments: Dict[str, Any]) -> List[TextContent]:
        """Analyze company using local agent."""
        company_name = arguments["company_name"]
        
        try:
            logger.info(f"Starting company analysis for: {company_name}")
            analysis = await self.company_agent.analyze(company_name=company_name)
            
            result = {
                "company_name": company_name,
                "analysis": safe_json_serialize(analysis),
                "timestamp": datetime.now().isoformat(),
                "agent": "company_agent"
            }
            
            return [TextContent(type="text", text=json.dumps(result, indent=2, default=str))]
            
        except Exception as e:
            logger.error(f"Company analysis error: {e}")
            return [TextContent(type="text", text=f"Company analysis failed: {str(e)}")]

    async def _discover_competitors(self, arguments: Dict[str, Any]) -> List[TextContent]:
        """Discover competitors using local agent."""
        project_name = arguments["project_name"]
        
        try:
            logger.info(f"Starting competitor discovery for: {project_name}")
            competitors = await self.competitor_agent.discover_and_analyze(project_name)
            
            result = {
                "project_name": project_name,
                "competitors": safe_json_serialize(competitors),
                "timestamp": datetime.now().isoformat(),
                "agent": "competitor_agent"
            }
            
            return [TextContent(type="text", text=json.dumps(result, indent=2, default=str))]
            
        except Exception as e:
            logger.error(f"Competitor discovery error: {e}")
            return [TextContent(type="text", text=f"Competitor discovery failed: {str(e)}")]

    async def _audit_pitch_deck(self, arguments: Dict[str, Any]) -> List[TextContent]:
        """Audit pitch deck files using local agent."""
        file_paths = arguments["file_paths"]
        
        try:
            logger.info(f"Starting pitch deck audit for files: {file_paths}")
            
            # Validate file paths
            for file_path in file_paths:
                if not os.path.exists(file_path):
                    return [TextContent(type="text", text=f"File not found: {file_path}")]
                if not file_path.lower().endswith(('.pptx', '.pdf')):
                    return [TextContent(type="text", text=f"Unsupported file type: {file_path}. Only PPTX and PDF are supported.")]
            
            audit_result = await self.deck_auditor.audit(file_paths)
            
            result = {
                "file_paths": file_paths,
                "audit_result": safe_json_serialize(audit_result),
                "timestamp": datetime.now().isoformat(),
                "agent": "deck_auditor"
            }
            
            return [TextContent(type="text", text=json.dumps(result, indent=2, default=str))]
            
        except Exception as e:
            logger.error(f"Pitch deck audit error: {e}")
            return [TextContent(type="text", text=f"Pitch deck audit failed: {str(e)}")]

    async def _verify_facts(self, arguments: Dict[str, Any]) -> List[TextContent]:
        """Verify facts from pitch deck using local agent."""
        file_path = arguments["file_path"]
        
        try:
            logger.info(f"Starting fact verification for file: {file_path}")
            
            # Validate file path
            if not os.path.exists(file_path):
                return [TextContent(type="text", text=f"File not found: {file_path}")]
            if not file_path.lower().endswith(('.pptx', '.pdf')):
                return [TextContent(type="text", text=f"Unsupported file type: {file_path}. Only PPTX and PDF are supported.")]
            
            verification_result = self.fact_checker.verify(file_path)
            
            result = {
                "file_path": file_path,
                "verification_result": safe_json_serialize(verification_result),
                "timestamp": datetime.now().isoformat(),
                "agent": "fact_checker"
            }
            
            return [TextContent(type="text", text=json.dumps(result, indent=2, default=str))]
            
        except Exception as e:
            logger.error(f"Fact verification error: {e}")
            return [TextContent(type="text", text=f"Fact verification failed: {str(e)}")]

    async def _analyze_market(self, arguments: Dict[str, Any]) -> List[TextContent]:
        """Analyze market using local agent."""
        company_name = arguments["company_name"]
        
        try:
            logger.info(f"Starting market analysis for: {company_name}")
            market_analysis = self.market_analyst.analyze(company_name)
            
            result = {
                "company_name": company_name,
                "market_analysis": safe_json_serialize(market_analysis),
                "timestamp": datetime.now().isoformat(),
                "agent": "market_analyst"
            }
            
            return [TextContent(type="text", text=json.dumps(result, indent=2, default=str))]
            
        except Exception as e:
            logger.error(f"Market analysis error: {e}")
            return [TextContent(type="text", text=f"Market analysis failed: {str(e)}")]

    async def _get_agent_status(self, arguments: Dict[str, Any]) -> List[TextContent]:
        """Get status of all agents."""
        try:
            status = {
                "server_name": "investor-intelligence",
                "server_status": "active",
                "agents": {
                    "company_agent": {
                        "status": "ready",
                        "description": "6-pillar venture capital analysis",
                        "last_used": "available"
                    },
                    "competitor_agent": {
                        "status": "ready", 
                        "description": "Competitor discovery and analysis",
                        "last_used": "available"
                    },
                    "deck_auditor": {
                        "status": "ready",
                        "description": "Pitch deck investment readiness audit",
                        "last_used": "available"
                    },
                    "fact_checker": {
                        "status": "ready",
                        "description": "Claim verification from pitch decks",
                        "last_used": "available"
                    },
                    "market_analyst": {
                        "status": "ready",
                        "description": "SWOT/PESTLE market analysis",
                        "last_used": "available"
                    }
                },
                "timestamp": datetime.now().isoformat()
            }
            
            return [TextContent(type="text", text=json.dumps(status, indent=2, default=str))]
            
        except Exception as e:
            logger.error(f"Agent status error: {e}")
            return [TextContent(type="text", text=f"Failed to get agent status: {str(e)}")]

async def main():
    """Main entry point for the MCP server."""
    import os
    import sys
    from dotenv import load_dotenv
    
    # Load environment variables from .env file
    load_dotenv()
    
    # Debug: Print environment variables (remove in production)
    print(f"GOOGLE_API_KEY set: {'GOOGLE_API_KEY' in os.environ}", file=sys.stderr)
    print(f"TAVILY_API_KEY set: {'TAVILY_API_KEY' in os.environ}", file=sys.stderr)
    print(f"SERPER_API_KEY set: {'SERPER_API_KEY' in os.environ}", file=sys.stderr)
    
    # Check required environment variables
    required_vars = ['GOOGLE_API_KEY', 'TAVILY_API_KEY', 'SERPER_API_KEY']
    missing_vars = [var for var in required_vars if not os.getenv(var)]
    
    if missing_vars:
        print(f"Missing required environment variables: {missing_vars}", file=sys.stderr)
        print("Please set these in your .env file or environment.", file=sys.stderr)
        return
    
    try:
        # Create and run MCP server (no Claude API key needed)
        mcp_server = InvestorIntelligenceMCPServer()
        print("MCP server initialized successfully", file=sys.stderr)
        
        async with stdio_server() as (read_stream, write_stream):
            from mcp.server.models import ServerCapabilities
            from mcp.types import ToolsCapability, ResourcesCapability
            
            capabilities = ServerCapabilities(
                tools=ToolsCapability(listChanged=False),
                resources=ResourcesCapability(subscribe=False, listChanged=False)
            )
            
            await mcp_server.server.run(
                read_stream,
                write_stream,
                InitializationOptions(
                    server_name="investor-intelligence",
                    server_version="1.0.0",
                    capabilities=capabilities,
                ),
            )
    except Exception as e:
        print(f"Error starting MCP server: {e}", file=sys.stderr)
        import traceback
        traceback.print_exc(file=sys.stderr)

if __name__ == "__main__":
    asyncio.run(main())
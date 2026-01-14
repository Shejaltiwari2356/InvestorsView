#!/usr/bin/env python3
"""
Test script to verify MCP server tools are working
"""

import asyncio
import json
from mcp_server import InvestorIntelligenceMCPServer

async def test_mcp_server():
    """Test the MCP server tools"""
    print("🧪 Testing MCP Server Tools...")
    
    try:
        # Initialize server
        server = InvestorIntelligenceMCPServer()
        print("✅ Server initialized successfully")
        
        # Test get_agent_status tool
        print("\n📊 Testing get_agent_status tool...")
        status_result = await server._get_agent_status({})
        print("✅ Agent status retrieved:")
        status_data = json.loads(status_result[0].text)
        for agent_name, agent_info in status_data["agents"].items():
            print(f"   - {agent_name}: {agent_info['status']}")
        
        print("\n🎯 All tests passed! MCP server is ready to use.")
        return True
        
    except Exception as e:
        print(f"❌ Test failed: {e}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    success = asyncio.run(test_mcp_server())
    exit(0 if success else 1)
#!/usr/bin/env python3
"""
Startup script for the Investor Intelligence MCP Server.
"""

import os
import sys
import subprocess
from pathlib import Path

def check_requirements():
    """Check if required packages are installed."""
    required_packages = ['mcp']
    missing_packages = []
    
    for package in required_packages:
        try:
            __import__(package)
        except ImportError:
            missing_packages.append(package)
    
    if missing_packages:
        print(f"Missing required packages: {', '.join(missing_packages)}")
        print("Installing missing packages...")
        subprocess.check_call([
            sys.executable, "-m", "pip", "install", 
            "-r", "mcp_requirements.txt"
        ])

def check_environment():
    """Check if required environment variables are set."""
    required_vars = [
        'GOOGLE_API_KEY',
        'TAVILY_API_KEY',
        'SERPER_API_KEY'
    ]
    
    missing_vars = []
    for var in required_vars:
        if not os.getenv(var):
            missing_vars.append(var)
    
    if missing_vars:
        print("⚠️  Missing environment variables:")
        for var in missing_vars:
            print(f"   - {var}")
        print("\nPlease set these in your .env file or environment.")
        return False
    
    return True

def main():
    """Main startup function."""
    print("🚀 Starting Investor Intelligence MCP Server")
    print("=" * 50)
    
    # Change to the merged directory
    os.chdir(Path(__file__).parent)
    
    # Check requirements
    print("📦 Checking requirements...")
    check_requirements()
    
    # Check environment
    print("🔧 Checking environment variables...")
    if not check_environment():
        print("❌ Environment check failed. Please fix the issues above.")
        return 1
    
    print("✅ All checks passed!")
    print("\n🤖 Available MCP Tools:")
    print("   - analyze_company: 6-pillar company analysis")
    print("   - discover_competitors: Competitor discovery and analysis")
    print("   - audit_pitch_deck: Pitch deck investment readiness audit")
    print("   - verify_facts: Claim verification from pitch decks")
    print("   - analyze_market: SWOT/PESTLE market analysis")
    print("   - get_agent_status: Status of all agents")
    
    print("\n📡 Starting MCP server...")
    print("   Server Name: investor-intelligence")
    print("   Protocol: stdio")
    print("   Agents: 5 local investment analysis agents")
    
    # Start the MCP server
    try:
        subprocess.run([sys.executable, "mcp_server.py"], check=True)
    except KeyboardInterrupt:
        print("\n👋 MCP server stopped by user")
    except subprocess.CalledProcessError as e:
        print(f"\n❌ MCP server failed with exit code {e.returncode}")
        return e.returncode
    
    return 0

if __name__ == "__main__":
    sys.exit(main())
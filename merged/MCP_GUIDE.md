# Investor Intelligence MCP Server Guide

## Overview
This MCP server provides direct access to your Investor Intelligence Suite agents through the MCP protocol, allowing you to:
- Analyze companies using the 6-pillar framework
- Discover and analyze competitors
- Audit pitch decks for investment readiness
- Verify facts and claims from documents
- Perform market analysis with SWOT/PESTLE frameworks

## Setup

### 1. Install Requirements
```bash
cd merged
pip install -r mcp_requirements.txt
```

### 2. Set Environment Variables
Add to your `.env` file:
```bash
GOOGLE_API_KEY=your_google_key_here
TAVILY_API_KEY=your_tavily_key_here
SERPER_API_KEY=your_serper_key_here
```

### 3. Start the Server
```bash
python start_mcp_server.py
```

## Available Tools

### 1. `analyze_company`
Perform 6-pillar venture capital analysis on a company.

**Example:**
```json
{
  "company_name": "Stripe"
}
```

### 2. `discover_competitors`
Discover and analyze competitors for a project/company.

**Example:**
```json
{
  "project_name": "Stripe"
}
```

### 3. `audit_pitch_deck`
Audit pitch deck files for investment readiness.

**Example:**
```json
{
  "file_paths": ["path/to/deck.pptx", "path/to/deck2.pdf"]
}
```

### 4. `verify_facts`
Extract and verify claims from a pitch deck file.

**Example:**
```json
{
  "file_path": "path/to/deck.pdf"
}
```

### 5. `analyze_market`
Perform quantitative market analysis with SWOT/PESTLE framework.

**Example:**
```json
{
  "company_name": "Stripe"
}
```

### 6. `get_agent_status`
Get status and health of all investment analysis agents.

**Example:**
```json
{}
```

## Usage in Kiro

Once the MCP server is running, you can use these tools in Kiro:

```
Analyze Tesla using the 6-pillar framework

Discover competitors for Stripe

Get status of all investment agents

Audit this pitch deck for investment readiness

Analyze the fintech market using SWOT analysis
```

## Resources

The MCP server provides these resources:
- `investor://agents/status` - Status of all agents
- `investor://agents/capabilities` - Detailed capabilities of each agent

## Troubleshooting

### Common Issues

1. **Missing API Keys**
   - Ensure `GOOGLE_API_KEY`, `TAVILY_API_KEY`, and `SERPER_API_KEY` are set
   - Check the API keys are valid

2. **Import Errors**
   - Run `pip install -r mcp_requirements.txt`
   - Ensure you're in the `merged` directory

3. **Agent Initialization Errors**
   - Check that all API keys are set correctly
   - Verify network connectivity to external APIs

4. **File Processing Issues**
   - Ensure file paths are correct and files exist
   - Only PPTX and PDF files are supported for deck audit and fact checking

### Debug Mode
Set environment variable for detailed logging:
```bash
export PYTHONPATH=.
export MCP_LOG_LEVEL=DEBUG
python mcp_server.py
```

## Benefits

- **Direct Access**: Use your investment agents directly through MCP
- **No External Dependencies**: Uses only your existing local agents
- **Comprehensive Analysis**: All 5 agents available through one interface
- **File Processing**: Support for pitch deck analysis and fact checking
- **Status Monitoring**: Check agent health and capabilities

## Next Steps
1. Set your API keys in the `.env` file
2. Install requirements: `pip install -r mcp_requirements.txt`
3. Test the server: `python start_mcp_server.py`
4. Restart Kiro to load the new MCP server
5. Try the usage examples above

You now have direct MCP access to your complete Investor Intelligence Suite!
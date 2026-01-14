# Kiro Configuration

This `.kiro` folder contains configuration and steering files for the Investor Intelligence Suite project.

## Structure

### Steering Files (`steering/`)
- `project-overview.md` - Always included project context and architecture overview
- `development-guidelines.md` - Always included coding standards and best practices
- `api-usage-patterns.md` - Manual inclusion for API development (use `#api` context key)
- `deployment-guide.md` - Manual inclusion for deployment tasks (use `#deploy` context key)  
- `troubleshooting.md` - Manual inclusion for debugging (use `#debug` context key)

### Settings (`settings/`)
- `mcp.json` - Model Context Protocol server configuration for web search and filesystem tools
- `workspace.json` - Workspace-specific configuration including preferences and integrations

### Hooks (`hooks/`)
- `test-runner.json` - Automatically run tests when Python files are saved
- `api-documentation.json` - Update API documentation when endpoints are modified
- `code-quality.json` - Run code quality checks on Python files (disabled by default)

### Agents (`agents/`)
- `custom-agents.json` - Custom agent configurations for specialized tasks

### Specs (`specs/`)
- `api-enhancement.md` - Specification for potential API enhancements and improvements

## Usage

### Always Active Steering
The following files are automatically included in all Kiro interactions:
- Project overview and architecture details
- Development guidelines and coding standards

### Context-Specific Steering
Use these context keys in chat to include specific guidance:
- `#api` - Include API usage patterns and examples
- `#deploy` - Include deployment and infrastructure guidance
- `#debug` - Include troubleshooting and debugging help

### Agent Hooks
Automated workflows that trigger on specific events:
- **Test Runner**: Runs tests automatically when Python files are saved
- **API Documentation**: Updates documentation when API files change
- **Code Quality**: Performs quality checks (can be enabled as needed)

### Custom Agents
Specialized agents for specific tasks:
- **API Tester**: Comprehensive API endpoint testing
- **Deployment Helper**: Infrastructure and deployment assistance

### Specifications
- **API Enhancement**: Roadmap for future API improvements and features

### Example Usage
```
#api How do I test the company analysis endpoint?
#deploy What's the best way to deploy this to AWS?
#debug The file upload is failing, help me debug
```

## MCP Configuration
The project includes MCP servers for:
- Web search capabilities for market research
- Filesystem operations for code analysis
- Auto-approved tools for common operations

## Project Context
This configuration supports a FastAPI-based venture capital analysis suite with 5 specialized AI agents for company analysis, competitor discovery, pitch deck auditing, fact checking, and market analysis.
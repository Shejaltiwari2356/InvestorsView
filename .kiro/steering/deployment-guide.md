---
inclusion: manual
contextKey: deploy
---

# Deployment Guide

## Local Development Setup

### Prerequisites
- Python 3.8+
- pip or conda package manager
- API keys for Google Gemini, Tavily, and Serper

### Quick Start
```bash
# Navigate to merged directory
cd merged

# Create virtual environment
python -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your API keys

# Run the server
python main.py
```

### Environment Configuration
Required environment variables in .env:
- GOOGLE_API_KEY
- GEMINI_API_KEY  
- TAVILY_API_KEY
- SERPER_API_KEY

## Production Deployment

### Docker Deployment
Create Dockerfile for containerized deployment with Python 3.11 base image.

### Cloud Options
- AWS Lambda + API Gateway with Mangum adapter
- Google Cloud Run with container deployment
- Azure Container Instances

### Performance Considerations
- Use Redis for caching
- Implement connection pooling
- Configure logging and monitoring
- Set up health checks and auto-scaling

### Security Best Practices
- Secure API key storage
- Use HTTPS in production
- Implement rate limit
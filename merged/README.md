# Investor Intelligence Suite

Unified API server consolidating 5 AI agents for venture capital analysis.

## 🚀 Quick Start

```bash
# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your API keys

# Run the server
python main.py
```

Server runs at: `http://localhost:8000`
API Docs: `http://localhost:8000/docs`

## 📡 API Endpoints

| Endpoint               | Method | Description                       |
| ---------------------- | ------ | --------------------------------- |
| `/`                    | GET    | Health check                      |
| `/company/analyze`     | POST   | 6-pillar company analysis         |
| `/competitor/discover` | POST   | Competitor discovery & analysis   |
| `/deck/audit`          | POST   | Pitch deck VC audit (file upload) |
| `/fact-check/verify`   | POST   | Claim verification (file upload)  |
| `/market/analyze`      | GET    | SWOT/PESTLE market analysis       |

## 🔑 Required API Keys

- `GOOGLE_API_KEY` - Google Gemini API
- `GEMINI_API_KEY` - Google GenAI SDK (alternative)
- `TAVILY_API_KEY` - Tavily web search
- `SERPER_API_KEY` - Serper Google search

## 📁 Project Structure

```
investor-s-edge/
├── main.py              # Unified FastAPI server
├── agents/              # AI agents
│   ├── company_agent.py
│   ├── competitor_agent.py
│   ├── deck_auditor.py
│   ├── fact_checker.py
│   └── market_analyst.py
├── tools/               # Shared tools
│   ├── tavily_tool.py
│   ├── serper_tool.py
│   └── file_parser.py
├── schemas/             # Pydantic models
│   ├── company.py
│   ├── market.py
│   └── requests.py
└── data/uploads/        # Temp file storage
```

## 📋 Example Usage

### Company Analysis

```bash
curl -X POST http://localhost:8000/company/analyze \
  -H "Content-Type: application/json" \
  -d '{"company_name": "Stripe"}'
```

### Competitor Discovery

```bash
curl -X POST http://localhost:8000/competitor/discover \
  -H "Content-Type: application/json" \
  -d '{"project_name": "Stripe"}'
```

### Market Analysis

```bash
curl "http://localhost:8000/market/analyze?name=Stripe"
```

### Deck Audit

```bash
curl -X POST http://localhost:8000/deck/audit \
  -F "files=@pitch_deck.pptx"
```

### Fact Check

```bash
curl -X POST http://localhost:8000/fact-check/verify \
  -F "file=@pitch_deck.pdf"
```

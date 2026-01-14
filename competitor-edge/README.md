# Investor Intelligence Suite - Full Stack Integration

This directory contains the integrated frontend for the **Investor Intelligence Suite**, which connects to the backend agents for comprehensive investment analysis.

## 🏗️ Architecture

### Frontend (competitor-edge)
- **Framework**: React + TypeScript + Vite
- **UI**: Tailwind CSS + shadcn/ui
- **Animations**: Framer Motion
- **Port**: `8080`

### Backend (merged)
- **Framework**: FastAPI + Python
- **AI**: Google Gemini + Tavily Search
- **Port**: `8000`

## 🚀 Quick Start

### 1. Start the Backend API

```bash
cd merged
pip install -r requirements.txt
python main.py
```

The API will be available at `http://localhost:8000`
API Documentation: `http://localhost:8000/docs`

### 2. Start the Frontend

```bash
cd competitor-edge
npm install
npm run dev
```

The frontend will be available at `http://localhost:8080`

## 🔌 API Integration

The frontend connects to these backend endpoints:

| Feature | Endpoint | Method | Description |
|---------|----------|--------|-------------|
| Company Analysis | `/company/analyze` | POST | 6-pillar VC-grade company analysis |
| Competitor Discovery | `/competitor/discover` | POST | Find and analyze competitors |
| Market Analysis | `/market/analyze` | GET | SWOT/PESTLE market analysis |
| Pitch Deck Audit | `/deck/audit` | POST | Audit pitch decks (file upload) |
| Fact Checker | `/fact-check/verify` | POST | Verify claims (file upload) |

## 📁 Project Structure

```
GenAI-FTW/
├── competitor-edge/          # Frontend React app
│   ├── src/
│   │   ├── lib/
│   │   │   └── api.ts        # API service layer
│   │   ├── types/
│   │   │   └── api.ts        # TypeScript types
│   │   └── pages/
│   │       ├── CompanyAnalysis.tsx
│   │       ├── CompetitorAnalysis.tsx
│   │       ├── MarketAnalysis.tsx
│   │       ├── PitchAnalyzer.tsx
│   │       └── FactChecker.tsx
│   └── .env.example          # Environment config
│
├── merged/                   # Unified Backend API
│   ├── main.py              # FastAPI entry point
│   ├── agents/              # AI agents
│   ├── schemas/             # Pydantic models
│   └── tools/               # Search & analysis tools
│
├── Company_Agent/           # Company analysis agent
├── Competitor-analyst/      # Competitor discovery agent
├── Pitch-deck-analyst/      # Pitch deck auditor
├── Pitch-deck-fact-checker/ # Fact verification agent
└── market-analyst/          # Market analysis agent
```

## ⚙️ Configuration

Create a `.env` file in `competitor-edge/`:

```bash
# API Base URL (default: http://localhost:8000)
VITE_API_BASE_URL=http://localhost:8000
```

For the backend, create a `.env` file in `merged/`:

```bash
GEMINI_API_KEY=your_gemini_api_key
TAVILY_API_KEY=your_tavily_api_key
SERPER_API_KEY=your_serper_api_key
```

## 🎯 Features

### Company Analysis (6-Pillar Model)
- **Strategic Identity**: Sub-sector, value proposition, reach
- **Financial Footprint**: Funding velocity, investor pedigree, burn rate
- **Human Capital**: Founder-market fit, leadership gaps, sentiment
- **Product Moat**: IP audit, technical USP, key claims
- **Momentum**: Partnership velocity, media sentiment, social proof
- **Risk Assessment**: Negative signals, concentration risk

### Market Analysis
- Financial KPIs (Revenue Growth, EBITDA, ROE)
- SWOT Analysis with evidence
- PESTLE Analysis (Political, Economic, Social, Technological, Legal, Environmental)
- Competitor landscape comparison
- Investment recommendation

### Competitor Discovery
- Automatic competitor identification via web search
- Full 6-pillar analysis for each competitor
- Comparative dashboards

### Pitch Deck Audit
- Multi-file upload support (PDF, PPTX)
- Investment readiness scoring
- Market intelligence integration
- Comparative analysis across multiple decks

### Fact Checker
- Claim extraction from documents
- Verification verdict (Verified/Inaccurate/Unverifiable)
- Evidence summaries with source links

## 🛠️ Development

### Frontend Hot Reload
The development server supports hot module replacement for rapid development.

### API Testing
Access the interactive API docs at `http://localhost:8000/docs` to test endpoints directly.

## 📝 License

MIT License

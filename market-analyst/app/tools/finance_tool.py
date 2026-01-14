# app/tools/finance_tool.py
import yfinance as yf

def fetch_financial_metrics(ticker: str):
    try:
        stock = yf.Ticker(ticker)
        hist = stock.history(period="1y")
        # Calculate volatility or year-over-year growth
        yearly_return = ((hist['Close'][-1] - hist['Close'][0]) / hist['Close'][0]) * 100
        
        return {
            "trailing_pe": stock.info.get("trailingPE"),
            "forward_pe": stock.info.get("forwardPE"),
            "revenue_growth": stock.info.get("revenueGrowth"),
            "yearly_stock_return": f"{yearly_return:.2f}%",
            "recommendation": stock.info.get("recommendationKey")
        }
    except Exception as e:
        return {"error": f"Financial pull failed: {str(e)}"}
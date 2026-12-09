from datetime import datetime, timezone
from typing import Literal

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="KRANCHEZ Portfolio API",
    description="Python API foundation for portfolio content and quantitative research services.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class RiskInput(BaseModel):
    account_balance: float = Field(gt=0)
    risk_percent: float = Field(gt=0, le=100)
    stop_distance: float = Field(gt=0, description="Stop distance in price units")
    value_per_price_unit_per_lot: float = Field(gt=0, description="Broker-specific contract conversion")


@app.get("/")
def root():
    return {"service": "KRANCHEZ Portfolio API", "status": "online", "docs": "/docs"}


@app.get("/api/health")
def health():
    return {"status": "healthy", "timestamp": datetime.now(timezone.utc).isoformat()}


@app.get("/api/profile")
def profile():
    return {
        "brand": "KRANCHEZ",
        "name": "Francis Gachoki",
        "headline": "IT Professional | Software Engineer | Technology Specialist | XAUUSD Trader",
        "market_symbol": "FOREXCOM:XAUUSD",
        "analytics_stack": ["Python", "NumPy", "Pandas", "SciPy", "FastAPI"],
    }


@app.post("/api/quant/risk-position")
def calculate_position_size(data: RiskInput):
    """
    Educational position-sizing helper.

    Contract value and price-unit conversion must be confirmed with the user's broker.
    This endpoint does not submit trades or provide a trading signal.
    """
    risk_amount = data.account_balance * (data.risk_percent / 100)
    loss_per_lot = data.stop_distance * data.value_per_price_unit_per_lot
    lots = risk_amount / loss_per_lot
    return {
        "risk_amount": round(risk_amount, 2),
        "estimated_lot_size": round(lots, 4),
        "assumptions": [
            "Broker contract specification supplied by caller",
            "Stop distance expressed in price units",
            "Excludes commission, spread, slippage and financing",
        ],
        "warning": "Verify contract specifications and calculations with your broker before using in a live account.",
    }


@app.get("/api/market/config")
def market_config():
    return {
        "symbol": "FOREXCOM:XAUUSD",
        "chart_provider": "TradingView",
        "chart_is_embedded": True,
        "market_data_note": "The embedded TradingView chart provides its own feed. This API does not fabricate live prices.",
    }

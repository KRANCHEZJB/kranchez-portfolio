# Python backend

This FastAPI service is the initial backend foundation for KRANCHEZ's portfolio.

## Run locally

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Open:
- API root: http://localhost:8000/
- Swagger documentation: http://localhost:8000/docs
- Health: http://localhost:8000/api/health

## Included endpoints

- `GET /api/profile` — portfolio identity and public configuration.
- `GET /api/market/config` — TradingView chart configuration metadata.
- `POST /api/quant/risk-position` — educational position-size calculation requiring broker-specific contract conversion.

## Important market-data boundary

The homepage and Forex page embed TradingView's `FOREXCOM:XAUUSD` chart. The API does not claim to provide a live XAUUSD price feed. If you later want Python to ingest market prices for independent analytics, connect a licensed/authorized provider and document its symbol, timezone, delay, rate limits and usage rights.

Never use the educational position-size endpoint without checking the instrument contract specification, tick/point value, account currency, commissions, spread and slippage with your broker.

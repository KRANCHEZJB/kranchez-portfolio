# KRANCHEZ | Francis Gachoki — Portfolio Prototype

A desktop-first, responsive multi-page portfolio built with Next.js, TypeScript and a Python FastAPI backend foundation.

## Features

- Navy blue and charcoal professional-financial-terminal design.
- Responsive navigation and ten portfolio pages.
- TradingView embedded `FOREXCOM:XAUUSD` chart on the homepage and Forex page.
- Compact market dashboard area on the homepage.
- Full-spectrum IT capability presentation.
- Software engineering, AI/data science and project pages.
- Dedicated XAUUSD methodology page documenting options, volatility, Greeks, sentiment, currency strength, quantitative research and price action.
- Python FastAPI backend with health, profile, market configuration and educational risk-position endpoint.

## Requirements

- Node.js 18.17+ (Node.js 20 LTS recommended)
- npm
- Python 3.10+

## Start the frontend

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Start the Python backend

In a second terminal:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

Open http://localhost:8000/docs.

## Before publishing

Replace all placeholders:
- `YOUR_EMAIL@example.com` in `app/contact/page.tsx`.
- LinkedIn URL in `components/site-shell.tsx` and `app/contact/page.tsx`.
- Education dates, verified experience, certifications and exact skill proficiency.
- Project descriptions/statuses and project-specific repository links.

## TradingView note

The embedded chart uses `FOREXCOM:XAUUSD`. Availability, real-time/delayed status and data rights depend on TradingView and the data provider. The chart is an external embed, not a custom market-data API. No price or performance values are fabricated by this prototype.

## Production recommendations

1. Add a proper contact endpoint and email provider.
2. Add database models and migrations only when content needs a CMS.
3. Add authenticated admin editing if portfolio content will be maintained through a dashboard.
4. Connect an authorized market-data provider before building Python-powered live analytics.
5. Add tests, accessibility review, analytics/privacy notices and deployment environment configuration.

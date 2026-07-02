# Shopify CRO Opportunity Engine (MVP)

## Features
- Enter Shopify store URL
- Crawl homepage HTML
- Extract evidence:
  - Title
  - Product links
  - Images
  - Add-to-cart buttons
- Generate evidence-based recommendations
- Rank by Impact, Confidence, Effort
- Placeholder competitor comparison
- Experiment briefs

## Backend
```bash
cd backend
pip install flask requests beautifulsoup4
python app.py
```

The Flask API runs on `http://127.0.0.1:5000` and exposes:

```http
POST /audit
Content-Type: application/json

{
  "url": "https://example-shopify-store.com"
}
```

## Frontend
```bash
cd frontend
npm install
npm run dev
```

The React + Tailwind frontend runs on `http://127.0.0.1:5173` and proxies `/audit` requests to the Flask backend.

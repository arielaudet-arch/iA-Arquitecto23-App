# iA Arquitecto23 App (EN) - Quick guide

## What's included
- React frontend + Node/Express backend
- Endpoints: /generate-plan-text and /generate-plan-image
- Demo 8x12 m plan loaded on start
- Settings: logo, theme, language, API Key (stored in localStorage)

## Run locally
1. Install Node.js (LTS)
2. Unzip the package
3. Open 2 terminals

Frontend:
```bash
cd iA_Arquitecto23_App_v1.0/frontend
npm install
npm run dev
```

Backend:
```bash
cd iA_Arquitecto23_App_v1.0/backend
npm install
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY to enable real AI calls
npm start
```

App will open at http://localhost:5173

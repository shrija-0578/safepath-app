# NaviSafe — Women Safety Web App (Ghaziabad Region)

A location-aware safety companion for the Ghaziabad / Delhi-NCR region. Computes a
Dynamic Safety Score per location from crowdsourced survey data, offers route
comparison, live navigation, community hazard reports, and one-tap Emergency SOS.

## Project structure

```
safepath-app/
├── backend/                  Node + Express API
│   ├── data/
│   │   └── survey_data.csv   Survey responses (starts as seed data, replace with real exports)
│   ├── routes/
│   │   ├── locations.js      GET endpoints for locations + safety scores
│   │   └── sos.js            SOS trigger + trusted contacts endpoints
│   ├── utils/
│   │   └── safetyScore.js    Dynamic Safety Score + Delta Risk calculation
│   └── server.js
└── frontend/                 React (Vite) + Tailwind, matches Figma mockup
    └── src/
        ├── pages/             One file per screen (Login, Home, SOS, etc.)
        ├── components/        Shared UI pieces (BottomNav, ScoreRing, etc.)
        └── App.jsx            Routing
```

## How the data pipeline works

1. Teammates fill the **Google Form** (see conversation for the exact question list) on
   their phones while surveying the 30 locations.
2. Once you have enough responses, open the linked **Google Sheet** → File → Download →
   **Comma Separated Values (.csv)**.
3. Replace `backend/data/survey_data.csv` with the downloaded file — **keep the same
   column headers**. Commit and push to GitHub.
4. Restart the backend. Safety Scores recalculate automatically from the new data.
   No code changes needed.

Until real data arrives, the app runs on realistic seed data for all 30 locations, so
every screen is fully functional today.

## Running locally

### Backend
```bash
cd backend
npm install
npm start        # runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm run dev       # runs on http://localhost:5173
```

The frontend expects the backend at `http://localhost:5000` (see `frontend/src/api.js`).

## Deploying for demo day

- Backend: Render / Railway free tier (just needs Node + the CSV file committed to the repo)
- Frontend: Vercel / Netlify free tier
- Because the CSV lives in the repo, redeploying after new survey data is just a
  `git push`.

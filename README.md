# Resonance — Singing Bowls Buyer Intelligence Dashboard

## Live Demo

🚀 **Live Dashboard:** [View Resonance Dashboard](https://singing-bowl-dashboard.vercel.app/)


A React + Vite frontend prototype for the buyer discovery and email-marketing workflow described in the JP IT Staffing assessment video.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
singing-bowl-dashboard/
├── index.html
├── package.json
├── README.md
└── src/
    ├── main.jsx                  # React entry point
    ├── App.jsx                   # App state and application shell
    ├── data.js                   # Sample buyer and campaign data
    ├── styles.css                # Global styles and responsive layout
    └── components/
        └── DashboardSections.jsx # Overview, buyer table and workflow views
```

## Current scope

Implemented in this prototype:
- Responsive dashboard layout and navigation
- Overview metrics and illustrative charts
- Sample buyer records
- Buyer search and email-status filtering
- Add buyer form (in-memory state only)
- Export visible buyer records to CSV
- Workflow information screens for validation, classification, campaigns and reports

Not connected yet:
- Live buyer discovery or web scraping
- Real email verification
- Gemini API classification
- Gmail sending
- Persistent database storage

All displayed buyer and campaign metrics are sample/demo data. No emails are sent by this prototype.

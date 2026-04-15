# Source Garden Hotel Management System (SGHMS)

## Overview
Internal hotel operations platform for Front Office, POS, and Stock Control. Built with React and Firebase, designed for offline-tolerant deployment in hotel environments.

## Technology Stack
- **Frontend**: React (v18+)
- **Styling**: Tailwind CSS
- **Database/Auth**: Firebase (Firestore, Auth)
- **State**: Persistent LocalStorage with Offline Queue
- **Integration**: V2 Folio System (Dual-write architecture)

## Key Features
- **POS**: SambaPOS-style interface with KOT routing.
- **Front Office**: 79-room property grid with check-in/checkout flows.
- **Financials**: V2 Folio engine with immutable invoice sequencing.
- **Offline Mode**: Automatic transaction queuing and background synchronization.

## Setup
1. Clone the repository.
2. Install dependencies: `npm install`.
3. Create `.env` based on `.env.example`.
4. Run locally: `npm start`.

## Scripts
- `npm run lint`: Run ESLint check.
- `npm run test`: Run unit and integration tests.
- `npm run build`: Create production bundle.
- `npm run deploy:production`: Deploy to Firebase Hosting.

## Architecture
See `TECH_ARCHITECTUREV2.md` and `FIREBASE_WRITE_FLOWCHARTS.md` for deep dives into data paths and the V2 folio engine.

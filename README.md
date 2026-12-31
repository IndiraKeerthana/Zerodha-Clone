# Zerodha Clone

An educational React project exploring the structure of a stock-trading website and portfolio dashboard. This is an independent learning project, not affiliated with Zerodha and not a real trading service.

## Current repository

| App | Purpose | Stack |
| --- | --- | --- |
| [frontend/](frontend/) | Public-facing pages, navigation, sign-up UI, product, pricing and support routes | React, React Router, Create React App |
| [dashboard/](dashboard/) | Separate portfolio dashboard application | React, React Router, Material UI, Chart.js, Axios |

The current default branch contains two frontend applications. A production backend, real-time broker integration, order execution and live market data are not established by the files currently in this branch.

## Project structure

```text
Zerodha-Clone/
├── frontend/
│   ├── public/
│   ├── src/
│   │   └── landing_page/
│   └── package.json
└── dashboard/
    ├── public/
    ├── src/
    │   ├── components/
    │   └── data/
    └── package.json
```

## Run locally

Prerequisites: Node.js and npm.

```bash
git clone https://github.com/IndiraKeerthana/Zerodha-Clone.git
cd Zerodha-Clone/frontend
npm ci
npm start
```

To run the separate dashboard, open another terminal:

```bash
cd Zerodha-Clone/dashboard
npm ci
npm start
```

If the default port is occupied, accept the development server's alternate port prompt. Each application can also be built independently with `npm run build` from its directory.

## Development roadmap

- Document and integrate the backend when it is ready to publish.
- Replace demo data with validated API responses.
- Add error handling, automated tests and reproducible deployment instructions.
- Keep credentials and API tokens out of the frontend and Git history.

The project is for learning and demonstration only. It is not intended for live trades or financial advice.

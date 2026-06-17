# Stock Dashboard

A personal stock-tracking dashboard built with **Next.js**, **React**, and **Tailwind CSS**. It fetches live quotes from Yahoo Finance and optionally overlays your personal holdings from an Excel file stored in OneDrive.

## Features

- **Live stock quotes** — current price, daily change (%), intraday high/low, 52-week high/low, market state, and last update time
- **Holdings overlay** — when a OneDrive Excel file is configured, each card also shows your average purchase price, number of shares, total position value, and unrealised P&L
- **Configurable stock list** — add or remove any Yahoo Finance ticker symbol in a single file
- **Auto-refreshing data** — quotes are cached for 5 minutes; a refresh button lets you invalidate the cache on demand
- **Dark UI** — clean dark theme built with Tailwind CSS

## Getting started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Environment variables

Create a `.env.local` file in the project root. If you only want to track publicly listed stocks (no personal holdings), the OneDrive variables are optional.

| Variable | Required | Description |
|---|---|---|
| `AZ_CLIENT_ID` | For holdings | Azure app registration client ID |
| `AZ_CLIENT_SECRET` | For holdings | Azure app registration client secret |
| `ONEDRIVE_REFRESH_TOKEN` | For holdings | Microsoft OAuth 2.0 refresh token |
| `ONEDRIVE_FILE_PATH` | For holdings | Path to the Excel file inside OneDrive, e.g. `stocks/holdings.xlsx` |

### Running locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Changing the stock list

Open [`lib/config.ts`](lib/config.ts) and edit the `SYMBOLS` array:

```ts
export const SYMBOLS: string[] = [
  "AAPL",      // US stocks — no suffix needed
  "TSLA",
  "NESTE.HE",  // Helsinki Stock Exchange — use the .HE suffix
  "VALMT.HE",
];
```

- Any ticker symbol recognised by Yahoo Finance works.
- Helsinki-listed stocks use the `.HE` suffix (e.g. `NESTE.HE`).
- Save the file and restart the dev server (or redeploy) for changes to take effect.

If you also maintain a OneDrive holdings file, any symbols present there are automatically merged with this list — you do not need to add them twice.

## OneDrive holdings (optional)

The dashboard can read your personal holdings from an Excel file (`.xlsx`) stored in your personal OneDrive. When configured, each matching stock card gains an extra section showing average purchase price, share count, total value, and P&L.

### Excel file format

The first sheet is used. The first row must contain headers. Three columns are read (case-insensitive):

| Column header | Description |
|---|---|
| `symbol` | Yahoo Finance ticker symbol (e.g. `NESTE.HE`) |
| `average` | Average purchase price per share |
| `amount` | Number of shares held (optional) |

Additional columns are ignored.

### Setting up Microsoft Graph access

1. **Create an Azure app registration** at [portal.azure.com](https://portal.azure.com).
   - Set the redirect URI to `http://localhost:3001/callback`.
   - Add delegated permissions: `Files.ReadWrite` and `offline_access`.
   - Generate a client secret.

2. **Obtain a refresh token** using the included helper script:

   ```bash
   AZ_CLIENT_ID=<your-client-id> AZ_CLIENT_SECRET=<your-client-secret> node scripts/get-token.mjs
   ```

   On Windows PowerShell:

   ```powershell
   $env:AZ_CLIENT_ID="<your-client-id>"; $env:AZ_CLIENT_SECRET="<your-client-secret>"; node scripts/get-token.mjs
   ```

   The script opens a browser for Microsoft login and prints the `ONEDRIVE_REFRESH_TOKEN` value when done.

3. **Add all four variables** to `.env.local` and set `ONEDRIVE_FILE_PATH` to the path of your Excel file relative to your OneDrive root (e.g. `stocks/holdings.xlsx`).

## Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, server components, `use cache`)
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [yahoo-finance2](https://github.com/gadicc/node-yahoo-finance2) — stock quote data
- [Microsoft Graph API](https://learn.microsoft.com/en-us/graph/overview) — OneDrive file access
- [@e965/xlsx](https://github.com/e965/xlsx) — Excel file parsing


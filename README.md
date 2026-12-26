# Stock Dashboard

A personal stock-tracking dashboard built with **Next.js**, **React**, and **Tailwind CSS**. It fetches live quotes from Yahoo Finance and optionally overlays your personal holdings from an Excel file stored in OneDrive.

![Gitfolio Preview](https://img.shields.io/badge/Next.js-16.5.3-black?style=flat-square&logo=next.js) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwind-css) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)

## Features

- **Live stock quotes** — current price, daily change (%), intraday high/low, 52-week high/low, market state, and last update time
- **Holdings overlay** — when a OneDrive Excel file is configured, each card also shows your average purchase price, number of shares, total position value, and unrealised P&L
- **Configurable stock list** — add or remove any Yahoo Finance ticker symbol in a single `/lib/config.ts`.
- **Auto-refreshing data** — quotes are cached for 5 minutes; a refresh button lets you invalidate the cache on demand

## Running local environment

### Prerequisites

- Node.js 18 or later
- npm

### Installation

`npm install`

### Environment variables

Create a `.env` file in the project root.

| Variable | Required | Description |
|---|---|---|
| `AZ_CLIENT_ID` | For holdings | Azure app registration client ID |
| `AZ_CLIENT_SECRET` | For holdings | Azure app registration client secret |
| `ONEDRIVE_FILE_ID` | For holdings | Azure OneDrive file ID (Excel file) |
| `ONEDRIVE_TABLE_NAME` | For holdings | The name of the holdings table |
| `ONEDRIVE_REFRESH_TOKEN` | For holdings | Microsoft OAuth 2.0 refresh token |

### Refresh token

First, login to your hotmail/outlook/live account. This defines what account the token is connected to.
Second, login to Azure Portal and get CLIENT_ID and CLIENT_SECRET from the App Registration.

Run command `node scripts/get-token.mjs` in the root folder.

Copy the token to `.env` file.

### Start the application

First, run the local development server `npm run dev`.
Then, open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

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

The first sheet is used. The first row must contain headers. Four columns are read (case-insensitive):

| Column header | Description |
|---|---|
| `symbol` | Yahoo Finance ticker symbol (e.g. `NESTE.HE`) |
| `average` | Average purchase price per share |
| `amount` | Number of shares held |
| `account` | Type of the investment account  |

Additional columns are ignored.

### Setting up Microsoft Graph access

1. **Create an Azure app registration** at [portal.azure.com](https://portal.azure.com).
   - Set the redirect URI to `http://localhost:3001/callback`.
   - Add delegated permissions: `Files.ReadWrite` and `offline_access`.
   - Generate a client secret.

2. **Obtain a refresh token** using the included helper script:

   `AZ_CLIENT_ID=<your-client-id> AZ_CLIENT_SECRET=<your-client-secret> node scripts/get-token.mjs`

   On Windows PowerShell:

   `$env:AZ_CLIENT_ID="<your-client-id>"; $env:AZ_CLIENT_SECRET="<your-client-secret>"; node scripts/get-token.mjs`

   The script opens a browser for Microsoft login and prints the `ONEDRIVE_REFRESH_TOKEN` value when done.

3. **Add all five variables** to `.env`.

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router, server components, `use cache`)
- [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [yahoo-finance2](https://github.com/gadicc/node-yahoo-finance2) — stock quote data
- [Microsoft Graph API](https://learn.microsoft.com/en-us/graph/overview) — OneDrive file access

## Debugging

The Excel data must be in an Excel table format which is not same as having data in a Excel sheet. Strange but true. Copy the data range and paste it as a table. Now it should in a table format which is accepted by the Graph API.

If the file ID in `.env` is not working, fetch the folder content level by level and get the ID that way eventually.

URL: `https://graph.microsoft.com/v1.0`

PATH: `/me/drive/items/root/children?$select=id,name`

Replace `root` with the ID of the target folder and fetch the items of that folder.

You can verify the file ID with and get the table name executing next requests.

`GET /me/drive/items/{file-id}?$select=id,name,webUrl`

`GET /me/drive/items/{file-id}/workbook/tables?$select=id,name`

### Graph Explorer

Open [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) and you can run same queries as above.

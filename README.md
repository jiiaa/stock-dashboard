# Stock Dashboard

## Listed stocks

User's portfolio data is fetched from Excel table in OneDrive.

Other interesting stocks can be listed in `/lib/config.ts`.

## Running local environment

### Refresh token

First, login to your hotmail/outlook/live account. This defines what account the token is connected to.
Second, login to Azure Portal and get 

Run command `node scripts/get-token.mjs` in the root folder.

Copy the token to `.env` file.

### Start the application

First, run the local development server `npm run dev`.
Then, open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Debugging

The Excel data must be in an Excel table format which is not same as having data in a Excel sheet. Strange but true. Copy the data range and paste it as a table. Now it should in a table format which is accepted by the Graph API.

If the file ID in `.env` is not working, fetch the folder content and get the ID that way eventually.

URL: `https://graph.microsoft.com/v1.0`

PATH: `/me/drive/items/root/children?$select=id,name`

Replace `root` with the ID of the target folder and fetch the items of that folder.

You can verify the file ID with and get the table name executing next requests.

`GET /me/drive/items/{file-id}?$select=id,name,webUrl`

`GET /me/drive/items/{file-id}/workbook/tables?$select=id,name`

### Graph Explorer

Open [Graph Explorer](https://developer.microsoft.com/en-us/graph/graph-explorer) and you can run same queries as above.

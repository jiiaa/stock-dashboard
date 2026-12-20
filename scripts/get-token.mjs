/**
 * One-time script to acquire a Microsoft Graph refresh token.
 *
 * Prerequisites:
 *   - Azure app registration with redirect URI: http://localhost:3001/callback
 *   - Delegated permissions: Files.ReadWrite, offline_access, User.Read
 *
 * Usage:
 *   AZ_CLIENT_ID=<id> AZ_CLIENT_SECRET=<secret> node scripts/get-token.mjs
 *
 * On Windows PowerShell:
 *   $env:AZ_CLIENT_ID="<id>"; $env:AZ_CLIENT_SECRET="<secret>"; node scripts/get-token.mjs
 *
 * After running, paste the printed ONEDRIVE_REFRESH_TOKEN into .env.local
 */

import http from "http";
import { exec } from "child_process";

process.loadEnvFile('./.env');

const CLIENT_ID = process.env.AZ_CLIENT_ID;
const CLIENT_SECRET = process.env.AZ_CLIENT_SECRET;
const REDIRECT = "http://localhost:3001/callback";
const SCOPE = "Files.ReadWrite offline_access";
const TOKEN_URL =
  "https://login.microsoftonline.com/consumers/oauth2/v2.0/token";
const AUTH_URL =
  "https://login.microsoftonline.com/consumers/oauth2/v2.0/authorize";

if (!CLIENT_ID || !CLIENT_SECRET) {
  console.error(
    "Error: AZ_CLIENT_ID and AZ_CLIENT_SECRET must be set as environment variables."
  );
  process.exit(1);
}

const authUrl =
  `${AUTH_URL}?client_id=${CLIENT_ID}` +
  `&response_type=code` +
  `&redirect_uri=${encodeURIComponent(REDIRECT)}` +
  `&scope=${encodeURIComponent(SCOPE)}` +
  `&prompt=select_account`;

console.log("\nOpening browser for Microsoft login...");
console.log("If it does not open automatically, visit:\n", authUrl, "\n");

exec(`start "" "${authUrl}"`);

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost:3001");
  const code = url.searchParams.get("code");
  const error = url.searchParams.get("error");

  if (error) {
    res.end(`Auth error: ${error} — ${url.searchParams.get("error_description")}`);
    server.close();
    return;
  }

  if (!code) {
    res.end("No code received.");
    return;
  }

  const tokenRes = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      code,
      redirect_uri: REDIRECT,
      grant_type: "authorization_code",
      scope: SCOPE,
    }),
  });

  const tokens = await tokenRes.json();

  if (!tokenRes.ok) {
    res.end(`Token exchange failed: ${JSON.stringify(tokens)}`);
    server.close();
    return;
  }

  console.log("\n✓ Success! Add the following to your .env.local:\n");
  console.log(`ONEDRIVE_REFRESH_TOKEN=${tokens.refresh_token}\n`);
  res.end("Done — check your terminal and close this tab.");
  server.close();
});

server.listen(3001, () => {
  console.log("Waiting for Microsoft redirect on http://localhost:3001/callback ...");
});

const TOKEN_URL =
  "https://login.microsoftonline.com/consumers/oauth2/v2.0/token";
const GRAPH_BASE = "https://graph.microsoft.com/v1.0";

async function getAccessToken(): Promise<string> {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.AZ_CLIENT_ID!,
      client_secret: process.env.AZ_CLIENT_SECRET!,
      refresh_token: process.env.ONEDRIVE_REFRESH_TOKEN!,
      grant_type: "refresh_token",
      scope: "Files.ReadWrite offline_access",
    }),
  });

  if (!res.ok) {
    throw new Error(`Token refresh failed (${res.status}): ${await res.text()}`);
  }

  const data = (await res.json()) as { access_token: string };
  return data.access_token;
}

export async function graphGet<T = unknown>(path: string): Promise<T> {
  const token = await getAccessToken();
  const res = await fetch(`${GRAPH_BASE}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error(`Graph API error (${res.status}): ${await res.text()}`);
  }

  return res.json() as Promise<T>;
}

export async function graphDownloadFile(filePath: string): Promise<ArrayBuffer> {
  const meta = await graphGet<Record<string, unknown>>(
    `/me/drive/root:/${encodeURIComponent(filePath)}`
  );

  const downloadUrl = meta["@microsoft.graph.downloadUrl"] as string | undefined;
  if (!downloadUrl) {
    throw new Error(`No download URL for file: ${filePath}`);
  }

  const res = await fetch(downloadUrl);
  if (!res.ok) {
    throw new Error(`File download error (${res.status})`);
  }

  return res.arrayBuffer();
}

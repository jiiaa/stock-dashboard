/*
// This is another way to fetch the holdings from OneDrive using MS Graph API.
import { unstable_cache } from "next/cache";
import * as XLSX from "@e965/xlsx";
import { graphDownloadFile } from "./graph";
import type { HoldingRow } from "./types";

async function fetchHoldings(): Promise<HoldingRow[]> {
  const filePath = process.env.ONEDRIVE_FILE_PATH!;

  const buffer = await graphDownloadFile(filePath);
  const workbook = XLSX.read(Buffer.from(buffer), { type: "buffer" });

  // Use the first sheet
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  // Convert to array of objects using the first row as headers
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet, {
    defval: null,
  });

  return rows
    .map((row: Record<string, unknown>) => {
      const keys = Object.keys(row);
      const symbolKey = keys.find((k) => k.toLowerCase() === "symbol");
      const priceKey = keys.find((k) => k.toLowerCase() === "average");
      const amountKey = keys.find((k) => k.toLowerCase() === "amount");

      return {
        symbol: symbolKey ? String(row[symbolKey] ?? "").trim() : "",
        averagePrice: priceKey ? Number(row[priceKey]) : 0,
        amount: amountKey ? Number(row[amountKey]) || null : null,
      } satisfies HoldingRow;
    })
    .filter((r: HoldingRow) => r.symbol !== "");
}

export const getHoldings = unstable_cache(fetchHoldings, ["holdings"], {
  revalidate: 5,
  tags: ["holdings"],
});
*/
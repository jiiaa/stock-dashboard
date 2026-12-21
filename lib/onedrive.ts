import { unstable_cache } from "next/cache";
import { graphGet } from "./graph";
import type { HoldingRow } from "./types";

interface TableRowsResponse {
  value: { values: unknown[][] }[];
}

interface HeaderRangeResponse {
  values: string[][];
}

async function fetchHoldings(): Promise<HoldingRow[]> {
  const fileId = process.env.ONEDRIVE_FILE_ID!;
  const tableName = process.env.ONEDRIVE_TABLE_NAME!;
  const base = `/me/drive/items/${fileId}/workbook/tables/${tableName}`;

  const [rowsData, headerData] = await Promise.all([
    graphGet<TableRowsResponse>(`${base}/rows`),
    graphGet<HeaderRangeResponse>(`${base}/headerRowRange`),
  ]);

  const headers = headerData.values[0].map((h) => h.toLowerCase().trim());
  const symbolIdx = headers.indexOf("symbol");
  const priceIdx = headers.indexOf("average");
  const amountIdx = headers.indexOf("amount");
  const businessIdx = headers.indexOf("business");

  if (symbolIdx === -1) {
    throw new Error('Excel table must have a "Symbol" column');
  }

  return rowsData.value
    .map((row) => {
      console.log("### row: ", row);
      const cells = row.values[0];
      return {
        symbol: String(cells[symbolIdx] ?? "").trim(),
        averagePrice: priceIdx >= 0 ? Number(cells[priceIdx]) || 0 : 0,
        amount: amountIdx >= 0 ? Number(cells[amountIdx]) || null : null,
        business: businessIdx >= 0 ? String(cells[businessIdx] ?? "").trim() : null,
      } satisfies HoldingRow;
    })
    .filter((r) => r.symbol !== "");
}

export const getHoldings = unstable_cache(fetchHoldings, ["holdings"], {
  revalidate: 3600,
  tags: ["holdings"],
});

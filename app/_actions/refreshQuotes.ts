"use server";

import { updateTag } from "next/cache";
import { revalidatePath } from "next/cache";

export async function refreshQuotes() {
  updateTag("quotes");
  revalidatePath("/");
}

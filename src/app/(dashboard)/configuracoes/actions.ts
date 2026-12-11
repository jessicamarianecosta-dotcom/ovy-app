"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/current-user";
import { regenerateApiKeyForUser } from "@/lib/api-key-auth";

export async function regenerateApiKeyAction() {
  const user = await requireUser();
  const apiKey = await regenerateApiKeyForUser(user.id);
  revalidatePath("/configuracoes");
  return apiKey;
}

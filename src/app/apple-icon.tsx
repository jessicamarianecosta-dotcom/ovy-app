import { readFile } from "fs/promises";
import path from "path";
import { isChristmasTheme } from "@/lib/seasonal-icon-theme";

// Força reavaliação a cada request (ver app/manifest.ts).
export const dynamic = "force-dynamic";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const file = isChristmasTheme()
    ? "apple-touch-icon-christmas.png"
    : "apple-touch-icon.png";
  const buf = await readFile(
    path.join(process.cwd(), "public", "icons", file),
  );
  return new Response(new Uint8Array(buf), {
    headers: { "Content-Type": "image/png" },
  });
}

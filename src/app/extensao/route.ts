import { NextResponse } from "next/server";

// Link curto e fixo pro .zip mais recente da extensão de Chrome (gerado
// automaticamente pelo GitHub Actions a cada atualização da pasta extension/).
const EXTENSION_ZIP_URL =
  "https://github.com/jessicamarianecosta-dotcom/ovy-app/releases/download/extension-latest/ovy-extensao-chrome.zip";

export async function GET() {
  return NextResponse.redirect(EXTENSION_ZIP_URL);
}

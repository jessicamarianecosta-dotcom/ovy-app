// ── Ícone sazonal de Natal (gorro) ──
// As mesmas datas usadas no app web (src/lib/seasonal-icon-theme.ts) — se
// mudar uma, mude a outra também. Troca o ícone da barra de ferramentas em
// tempo real via chrome.action.setIcon, sem precisar publicar nova versão
// da extensão; o ícone de gerenciamento da extensão (chrome://extensions)
// continua fixo, pois esse não pode ser trocado em runtime.
const ICON_THEME_START = "2026-12-01T00:00:00-03:00";
const ICON_THEME_END = "2027-01-06T23:59:59-03:00";

function isChristmasActive() {
  const now = Date.now();
  return (
    now >= new Date(ICON_THEME_START).getTime() &&
    now <= new Date(ICON_THEME_END).getTime()
  );
}

async function applySeasonalIcon() {
  const suffix = isChristmasActive() ? "-christmas" : "";
  try {
    await chrome.action.setIcon({
      path: {
        16: `icons/icon16${suffix}.png`,
        32: `icons/icon32${suffix}.png`,
        48: `icons/icon48${suffix}.png`,
      },
    });
  } catch {
    // Não crítico — o ícone padrão continua funcionando.
  }
}

chrome.runtime.onInstalled.addListener(() => {
  applySeasonalIcon();
  chrome.alarms.create("ovy-seasonal-icon-check", { periodInMinutes: 12 * 60 });
});
chrome.runtime.onStartup.addListener(applySeasonalIcon);
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "ovy-seasonal-icon-check") applySeasonalIcon();
});

let offscreenReady = null;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, Math.max(0, ms)));
}

async function ensureOffscreenDocument() {
  if (offscreenReady) return offscreenReady;
  offscreenReady = (async () => {
    const existing = await chrome.runtime.getContexts?.({
      contextTypes: ["OFFSCREEN_DOCUMENT"],
    });
    if (existing && existing.length > 0) return;
    await chrome.offscreen.createDocument({
      url: "offscreen.html",
      reasons: ["USER_MEDIA"],
      justification: "Capturar o áudio da aba pra transcrever a mensagem clicada.",
    });
  })();
  return offscreenReady;
}

// Avisa o offscreen pra soltar a stream e destrói o documento por
// completo — é a única forma garantida de encerrar qualquer MediaStream
// que tenha ficado preso, evitando "Cannot capture a tab with an active
// stream" numa tentativa seguinte.
async function forceReleaseAnyCapture() {
  try {
    await Promise.race([chrome.runtime.sendMessage({ type: "OFFSCREEN_STOP" }), sleep(1500)]);
  } catch {
    // sem documento offscreen pra responder, tudo bem.
  }
  try {
    await chrome.offscreen.closeDocument();
  } catch {
    // já não existia nenhum documento offscreen.
  }
  offscreenReady = null;
}

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === "RECORD_TAB_AUDIO") {
    const tabId = sender.tab?.id;
    recordTabAudio(tabId, message.maxMs || 20000)
      .then((dataUrl) => sendResponse({ ok: true, dataUrl }))
      .catch((error) => sendResponse({ ok: false, error: error.message || String(error) }));
    return true;
  }

  if (message.type === "STOP_RECORDING_EARLY") {
    chrome.runtime.sendMessage({ type: "OFFSCREEN_STOP_RECORDING" }).catch(() => {});
    return false;
  }
});

async function recordTabAudio(tabId, maxMs) {
  if (!tabId) throw new Error("Aba não encontrada.");

  await forceReleaseAnyCapture();
  await ensureOffscreenDocument();

  let streamId;
  try {
    streamId = await chrome.tabCapture.getMediaStreamId({ targetTabId: tabId });
  } catch (error) {
    if (String(error.message || error).includes("has not been invoked")) {
      throw new Error(
        "Clique no ícone do Ovy na barra de extensões (abre e fecha o popup) e tente de novo — o Chrome exige isso uma vez por aba antes de liberar a captura de áudio."
      );
    }
    throw error;
  }

  const response = await Promise.race([
    chrome.runtime.sendMessage({ type: "OFFSCREEN_RECORD", streamId, maxMs }),
    sleep(maxMs + 5000).then(() => null),
  ]);

  await forceReleaseAnyCapture();

  if (!response?.ok) {
    throw new Error(response?.error || "Não consegui gravar o áudio da aba.");
  }
  return response.dataUrl;
}

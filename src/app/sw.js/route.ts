// Service worker novo (o Ovy ainda não tinha um). Servido como rota
// dinâmica, não como public/sw.js estático, justamente para que o
// conteúdo mude a cada deploy — o navegador só detecta "tem versão nova"
// quando os bytes do próprio sw.js mudam.
export const dynamic = "force-dynamic";

const BUILD_ID =
  process.env.VERCEL_GIT_COMMIT_SHA ||
  process.env.VERCEL_DEPLOYMENT_ID ||
  String(Date.now());

const SW_SOURCE = `// build: ${BUILD_ID}
// Minimalista de propósito: não cacheia páginas nem respostas de API.
// Só existe pra (a) tornar o app instalável e (b) avisar quando há uma
// versão nova, via o fluxo de "waiting" abaixo.
self.addEventListener("install", () => {
  // Não chama skipWaiting() aqui de propósito: o novo worker fica em
  // "waiting" até o cliente confirmar (clique no aviso "Atualizar").
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", () => {
  // No-op: deixa a requisição seguir normal pra rede.
});
`;

export async function GET() {
  return new Response(SW_SOURCE, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-cache",
      "Service-Worker-Allowed": "/",
    },
  });
}

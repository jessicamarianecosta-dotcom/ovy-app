"use client";

import { useEffect } from "react";
import { toast } from "sonner";

function notifyUpdateAvailable(worker: ServiceWorker) {
  toast("Nova versão disponível", {
    description: "Atualize para pegar as últimas novidades do app.",
    duration: Infinity,
    action: {
      label: "Atualizar",
      onClick: () => worker.postMessage({ type: "SKIP_WAITING" }),
    },
  });
}

export function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (reloading) return;
      reloading = true;
      window.location.reload();
    });

    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        // Já tinha uma versão nova esperando de uma sessão anterior.
        if (registration.waiting && navigator.serviceWorker.controller) {
          notifyUpdateAvailable(registration.waiting);
        }

        registration.addEventListener("updatefound", () => {
          const newWorker = registration.installing;
          newWorker?.addEventListener("statechange", () => {
            if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
              notifyUpdateAvailable(newWorker);
            }
          });
        });

        // PWAs instaladas podem ficar abertas por dias sem navegação nova;
        // reforça a verificação quando o app volta ao primeiro plano.
        document.addEventListener("visibilitychange", () => {
          if (document.visibilityState === "visible") {
            registration.update().catch(() => {});
          }
        });
      })
      .catch(() => {
        // Não-fatal — o app funciona normalmente sem um service worker
        // ativo, só não fica instalável nesse caso.
      });
  }, []);

  return null;
}

"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Copy, RefreshCw, Eye, EyeOff } from "lucide-react";
import { regenerateApiKeyAction } from "@/app/(dashboard)/configuracoes/actions";

export function ApiKeyCard({
  legacyPlaintextApiKey,
  lastFour,
}: {
  legacyPlaintextApiKey: string | null;
  lastFour: string | null;
}) {
  // Chave recém-gerada nesta sessão do navegador — a única vez que a chave
  // completa fica disponível. `legacyPlaintextApiKey` é só para quem gerou a
  // chave antes desta auditoria e ainda não regenerou (ver api-key-auth.ts);
  // some assim que a pessoa gerar uma chave nova.
  const [freshApiKey, setFreshApiKey] = useState<string | null>(null);
  const [legacyKey, setLegacyKey] = useState(legacyPlaintextApiKey);
  const [currentLastFour, setCurrentLastFour] = useState(lastFour);
  const [visible, setVisible] = useState(false);
  const [isPending, startTransition] = useTransition();

  const hasAnyKey = Boolean(freshApiKey || legacyKey || currentLastFour);

  function regenerate() {
    startTransition(async () => {
      const key = await regenerateApiKeyAction();
      setFreshApiKey(key);
      setLegacyKey(null);
      setCurrentLastFour(key.slice(-4));
      setVisible(true);
      toast.success("Nova chave gerada. Copie agora — ela não será mostrada de novo.");
    });
  }

  async function copy(value: string) {
    await navigator.clipboard.writeText(value);
    toast.success("Chave copiada.");
  }

  return (
    <div className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6">
      <h2 className="font-semibold text-neutral-900">Chave de API</h2>
      <p className="mt-1 text-sm text-neutral-500">
        Use essa chave para conectar a extensão do Ovy no navegador.
      </p>

      {freshApiKey ? (
        <>
          <div className="mt-4 flex items-center gap-2">
            <code className="flex-1 truncate rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-700">
              {visible ? freshApiKey : "•".repeat(24)}
            </code>
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              className="rounded-lg border border-neutral-300 p-2 hover:bg-neutral-50"
              aria-label={visible ? "Esconder chave" : "Mostrar chave"}
            >
              {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => copy(freshApiKey)}
              className="rounded-lg border border-neutral-300 p-2 hover:bg-neutral-50"
              aria-label="Copiar chave"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-xs font-medium text-amber-600">
            Copie e cole na extensão agora — por segurança, não guardamos a
            chave completa, e ela não aparecerá de novo nesta tela.
          </p>
        </>
      ) : legacyKey ? (
        <>
          <div className="mt-4 flex items-center gap-2">
            <code className="flex-1 truncate rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-700">
              {visible ? legacyKey : "•".repeat(24)}
            </code>
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              className="rounded-lg border border-neutral-300 p-2 hover:bg-neutral-50"
              aria-label={visible ? "Esconder chave" : "Mostrar chave"}
            >
              {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => copy(legacyKey)}
              className="rounded-lg border border-neutral-300 p-2 hover:bg-neutral-50"
              aria-label="Copiar chave"
            >
              <Copy className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-2 text-xs text-neutral-400">
            Esta chave foi gerada antes de uma melhoria de segurança: ao gerar
            uma nova, deixamos de guardá-la em texto simples no servidor.
            Recomendamos gerar uma nova chave.
          </p>
        </>
      ) : currentLastFour ? (
        <p className="mt-4 rounded-lg bg-neutral-100 px-3 py-2 text-sm text-neutral-700">
          ovy_••••••••••••••••••••{currentLastFour}
        </p>
      ) : (
        <p className="mt-4 text-sm text-neutral-400">Nenhuma chave gerada ainda.</p>
      )}

      <button
        type="button"
        onClick={regenerate}
        disabled={isPending}
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium hover:bg-neutral-50 disabled:opacity-50"
      >
        <RefreshCw className="h-4 w-4" />
        {hasAnyKey ? "Gerar nova chave" : "Gerar chave"}
      </button>
      {hasAnyKey && (
        <p className="mt-2 text-xs text-neutral-400">
          Gerar uma nova chave invalida a anterior — você precisará atualizar a extensão.
        </p>
      )}
    </div>
  );
}

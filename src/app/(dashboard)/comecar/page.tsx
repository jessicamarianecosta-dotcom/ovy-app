import Link from "next/link";
import { CheckCircle2, Download, Laptop, Smartphone, MousePointerClick } from "lucide-react";
import { requireUser } from "@/lib/current-user";
import { ApiKeyCard } from "@/components/api-key-card";

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-neutral-900 text-sm font-semibold text-white">
        {n}
      </div>
      <div className="pb-6">
        <p className="font-medium text-neutral-900">{title}</p>
        <div className="mt-1 text-sm text-neutral-600">{children}</div>
      </div>
    </div>
  );
}

export default async function ComecarPage({ searchParams }: PageProps<"/comecar">) {
  const user = await requireUser();
  const params = await searchParams;
  const checkoutOk = params.checkout === "sucesso";

  return (
    <div className="mx-auto max-w-3xl">
      {checkoutOk && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
          <CheckCircle2 className="h-5 w-5 flex-none" />
          <p>
            Assinatura confirmada! Agora é só conectar o Ovy no computador e/ou no celular —
            o passo a passo está logo abaixo.
          </p>
        </div>
      )}

      <h1 className="text-2xl font-semibold">Como usar o Ovy</h1>
      <p className="mt-1 text-sm text-neutral-500">
        O Ovy funciona de dois jeitos — escolha um ou configure os dois, usando a mesma
        chave de API nos dois lugares.
      </p>

      {/* ---------------- Computador ---------------- */}
      <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <Laptop className="h-5 w-5 text-neutral-900" />
          <h2 className="font-semibold text-neutral-900">No computador (WhatsApp Web)</h2>
        </div>
        <p className="mt-1 text-sm text-neutral-500">
          Uma extensão do Chrome que adiciona um botão de transcrever em cada áudio.
        </p>

        <div className="mt-6">
          <Step n={1} title="Baixe a extensão">
            <p>
              Ainda não está na Chrome Web Store — o arquivo é baixado direto daqui, em modo
              desenvolvedor.
            </p>
            <a
              href="/extensao"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700"
            >
              <Download className="h-4 w-4" />
              Baixar extensão (.zip)
            </a>
          </Step>
          <Step n={2} title="Instale no Chrome">
            <ol className="list-decimal space-y-1 pl-4">
              <li>Extraia o arquivo .zip baixado em uma pasta.</li>
              <li>
                Abra <code className="rounded bg-neutral-100 px-1.5 py-0.5">chrome://extensions</code> no
                Chrome.
              </li>
              <li>Ative o <strong>Modo do desenvolvedor</strong> (canto superior direito).</li>
              <li>
                Clique em <strong>Carregar sem compactação</strong> e selecione a pasta que você
                extraiu.
              </li>
            </ol>
          </Step>
          <Step n={3} title="Conecte sua conta">
            <p>
              Clique no ícone do Ovy na barra de extensões do Chrome, cole a chave abaixo no
              popup e salve.
            </p>
            <p className="mt-2 text-xs text-neutral-400">
              Se o computador reiniciar ou a extensão perder a conexão, é só abrir o ícone de
              novo e colar a chave outra vez.
            </p>
          </Step>
          <Step n={4} title="Use no WhatsApp Web">
            <p>
              Abra{" "}
              <a
                href="https://web.whatsapp.com"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-neutral-900 underline"
              >
                web.whatsapp.com
              </a>{" "}
              e clique <strong>uma vez</strong> no ícone do Ovy na barra de extensões — o
              Chrome exige isso uma vez por aba antes de liberar a gravação. Depois, é só
              clicar no botão <strong>📝</strong> que aparece do lado de qualquer áudio.
            </p>
          </Step>
        </div>
      </section>

      {/* ---------------- Celular ---------------- */}
      <section className="mt-6 rounded-2xl border border-neutral-200 bg-white p-6">
        <div className="flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-neutral-900" />
          <h2 className="font-semibold text-neutral-900">No celular (compartilhar áudio)</h2>
        </div>
        <p className="mt-1 text-sm text-neutral-500">
          O app Android é o próprio Ovy — e recebe áudio direto do botão compartilhar do
          WhatsApp.
        </p>

        <div className="mt-6">
          <Step n={1} title="Baixe e instale o app">
            <p>
              O Android pode pedir pra habilitar <strong>“Instalar de fontes desconhecidas”</strong>{" "}
              na primeira vez — é normal, o app ainda não está na Play Store.
            </p>
            <a
              href="/android"
              className="mt-3 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-700"
            >
              <Download className="h-4 w-4" />
              Baixar app Android (.apk)
            </a>
          </Step>
          <Step n={2} title="Faça login">
            <p>Abra o app e entre com a mesma conta que você usa aqui no site.</p>
          </Step>
          <Step n={3} title="Conecte sua conta">
            <p>
              Toque no menu <strong>⋮</strong> no canto superior do app → <strong>“Chave de
              API (p/ compartilhar do WhatsApp)”</strong> → cole a mesma chave abaixo → salvar.
            </p>
          </Step>
          <Step n={4} title="Compartilhe um áudio">
            <p>
              No WhatsApp, abra qualquer áudio recebido, toque em <strong>compartilhar</strong> e
              escolha <strong>Ovy</strong>. A transcrição aparece na hora, pronta pra copiar.
            </p>
          </Step>
        </div>
      </section>

      <div className="mt-6">
        <ApiKeyCard legacyPlaintextApiKey={user.apiKey} lastFour={user.apiKeyLastFour} />
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 px-5 py-4 text-sm text-neutral-600">
        <MousePointerClick className="h-4 w-4 flex-none" />
        <p>
          Pode voltar a esta página quando quiser pelo menu{" "}
          <Link href="/comecar" className="font-medium text-neutral-900 underline">
            Como usar
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

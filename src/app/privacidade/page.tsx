import Link from "next/link";
import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";

export const metadata = { title: "Política de Privacidade" };

export default function PrivacidadePage() {
  return (
    <div className="flex-1">
      <SiteHeader />
      <article className="mx-auto max-w-2xl px-6 py-16 text-sm leading-relaxed text-gray-600">
        <h1 className="text-2xl font-semibold text-ovy-navy">Política de Privacidade</h1>
        <p className="mt-2 text-xs text-gray-400">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>

        <h2 className="mt-8 text-lg font-semibold text-ovy-navy">1. O que coletamos</h2>
        <p className="mt-2">
          Coletamos seu e-mail e telefone (no cadastro com senha ou por link
          mágico por e-mail), o áudio que você envia ou grava para
          transcrição, e o texto resultante da transcrição.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">2. Como usamos seus dados</h2>
        <p className="mt-2">
          O áudio enviado é processado para gerar a transcrição e, em seguida,
          descartado — não armazenamos o arquivo de áudio de forma permanente.
          O texto da transcrição é salvo na sua conta apenas quando você opta
          por salvá-lo, e fica visível somente para você.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">3. Compartilhamento com terceiros</h2>
        <p className="mt-2">
          Usamos provedores para operar o serviço: processamento de
          transcrição (Groq), autenticação por e-mail (Resend), hospedagem
          (Vercel), banco de dados (Turso) e pagamentos (Stripe). Esses
          provedores processam dados estritamente para viabilizar essas
          funções.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">4. Segurança</h2>
        <p className="mt-2">
          O acesso à sua conta é protegido por autenticação. Trabalhamos para
          manter boas práticas de segurança, mas não prometemos criptografia
          de ponta a ponta nem certificações que ainda não implementamos.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">5. Seus direitos</h2>
        <p className="mt-2">
          Você pode excluir qualquer transcrição salva a qualquer momento pelo
          histórico, e pode encerrar sua conta entrando em contato conosco.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">6. Contato</h2>
        <p className="mt-2">
          Dúvidas sobre privacidade:{" "}
          <a href="mailto:contato@ovyapp.com.br" className="underline">
            contato@ovyapp.com.br
          </a>
          .
        </p>

        <h2
          id="extensao-chrome"
          className="mt-10 scroll-mt-24 text-lg font-semibold text-ovy-navy"
        >
          7. Extensão do Ovy para Chrome (WhatsApp Web)
        </h2>
        <p className="mt-2">
          Esta seção detalha, especificamente, o que a extensão{" "}
          <strong>Ovy — Transcrever WhatsApp Web</strong> faz, para que serve
          cada permissão que ela pede do navegador e como seus dados são
          tratados quando você a usa.
        </p>

        <h3 className="mt-5 text-base font-semibold text-ovy-navy">
          O que a extensão faz
        </h3>
        <p className="mt-2">
          A extensão adiciona um botão de transcrever ao lado de cada
          mensagem de áudio dentro de web.whatsapp.com. Ao clicar nele, a
          extensão toca a mensagem automaticamente e grava, só daquele áudio
          específico, o som que já sai processado da própria aba — ela não
          lê, acessa ou armazena nenhuma outra informação do seu WhatsApp
          (contatos, conversas de texto, mídias, etc.).
        </p>

        <h3 className="mt-5 text-base font-semibold text-ovy-navy">
          Por que cada permissão é necessária
        </h3>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <li>
            <strong>tabCapture</strong> — grava o áudio de saída da aba do
            WhatsApp Web no momento em que você clica para transcrever uma
            mensagem específica. É a única forma técnica de capturar esse
            áudio, já que o WhatsApp Web decodifica o som internamente, sem
            usar uma tag de áudio comum que a extensão poderia simplesmente
            ler.
          </li>
          <li>
            <strong>offscreen</strong> — permissão exigida pelo Chrome
            (Manifest V3) para processar esse áudio gravado fora da página
            visível, antes de enviá-lo para transcrição.
          </li>
          <li>
            <strong>storage</strong> — guarda, só localmente no seu
            navegador, a sua chave de API do Ovy, para que a extensão saiba
            qual conta usar ao transcrever.
          </li>
          <li>
            <strong>Permissão de host (ovy-app.vercel.app)</strong> — permite
            que a extensão envie o áudio gravado para os servidores do Ovy e
            receba de volta o texto transcrito.
          </li>
        </ul>

        <h3 className="mt-5 text-base font-semibold text-ovy-navy">
          O que acontece com o áudio capturado
        </h3>
        <p className="mt-2">
          O áudio capturado pela extensão é enviado para o Ovy, transcrito e
          descartado em seguida — assim como qualquer outro áudio enviado ao
          Ovy (seção 2 acima), ele não é armazenado de forma permanente. A
          extensão não grava a tela, o microfone, o histórico de navegação
          nem o conteúdo de outras abas ou sites: ela só atua dentro de
          web.whatsapp.com, e só no momento em que você clica para
          transcrever uma mensagem.
        </p>
        <p className="mt-2">
          A extensão não vende nem compartilha dados com terceiros para fins
          de publicidade. O único compartilhamento é com os próprios
          servidores do Ovy, para gerar a transcrição — sujeito às mesmas
          regras do restante desta política.
        </p>

        <Link href="/" className="mt-10 inline-block text-sm font-medium text-ovy-navy underline">
          Voltar para a página inicial
        </Link>
      </article>
      <SiteFooter />
    </div>
  );
}

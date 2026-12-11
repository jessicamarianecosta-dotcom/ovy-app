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
          O áudio enviado é processado só para gerar a transcrição e, em
          seguida, descartado — não armazenamos o arquivo de áudio de forma
          permanente. O texto resultante (versão literal e versão organizada)
          é salvo automaticamente no histórico da sua conta assim que a
          transcrição termina, para que você possa consultá-lo depois, e fica
          visível somente para você. Você pode excluir qualquer transcrição do
          histórico a qualquer momento (seção 5).
        </p>
        <p className="mt-2">
          A base legal para esse tratamento é a execução do contrato de uso do
          Ovy (art. 7º, V, da LGPD): transcrever o áudio que você mesmo envia é
          a própria função do serviço que você contratou.
        </p>
        <p className="mt-2">
          <strong>Dados de terceiros nas mensagens:</strong> se o áudio que
          você transcreve contém a voz ou menciona dados pessoais de outra
          pessoa (ex.: um contato que te mandou o áudio no WhatsApp), você é
          responsável por ter base legal para tratar esse conteúdo (geralmente
          o uso legítimo de uma conversa da qual você já participa) e por
          observar os direitos dessa pessoa. O Ovy apenas processa o áudio que
          você decide enviar; não acessamos outras mensagens, contatos ou
          mídias da sua conta do WhatsApp.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">3. Compartilhamento com terceiros</h2>
        <p className="mt-2">
          Usamos provedores (operadores, nos termos da LGPD) para operar o
          serviço, cada um recebendo apenas os dados necessários à sua função:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li><strong>Groq</strong> — processa o áudio para gerar o texto transcrito (infraestrutura nos EUA). Configuramos a opção de retenção zero (Zero Data Retention) do Groq para as chamadas de inferência, reduzindo ao mínimo oferecido pelo fornecedor o tempo que esses dados ficam retidos nos servidores dele.</li>
          <li><strong>Resend</strong> — envia e-mails de login e verificação de conta.</li>
          <li><strong>Vercel</strong> — hospedagem da aplicação e dos servidores.</li>
          <li><strong>Turso</strong> — banco de dados onde ficam sua conta, histórico e configurações.</li>
          <li><strong>Stripe</strong> — processamento de pagamentos e dados de cobrança do plano Pro e pacotes avulsos.</li>
        </ul>
        <p className="mt-2">
          Alguns desses provedores podem processar dados fora do Brasil
          (transferência internacional), o que fazemos com base no art. 33 da
          LGPD, exigindo desses provedores garantias contratuais de proteção
          de dados equivalentes. Não vendemos seus dados, e não os usamos para
          treinar modelos de terceiros nem para publicidade.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">4. Retenção e exclusão</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Arquivo de áudio enviado: processado em memória e descartado logo após a transcrição; não fica salvo.</li>
          <li>Texto transcrito: mantido no histórico até você excluí-lo ou encerrar sua conta.</li>
          <li>Dados de cadastro (e-mail, telefone, senha com hash): mantidos enquanto a conta existir.</li>
          <li>Registros de cobrança: mantidos pelo prazo exigido pela legislação fiscal e pelo Código Civil (em geral até 5 anos).</li>
          <li>Ao encerrar a conta, excluímos seus dados em até 30 dias, ressalvado o que a lei exigir manter por mais tempo (ex.: dados fiscais).</li>
        </ul>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">5. Seus direitos (LGPD)</h2>
        <p className="mt-2">
          Você pode excluir qualquer transcrição salva a qualquer momento pelo
          histórico. Além disso, nos termos dos arts. 17 a 22 da LGPD, você
          pode solicitar a qualquer momento: confirmação de tratamento, acesso
          aos seus dados, correção, anonimização ou exclusão de dados
          desnecessários, portabilidade, informação sobre compartilhamento com
          terceiros e revogação de consentimento, além do encerramento
          completo da conta. Responderemos em até 15 dias.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">6. Segurança e incidentes</h2>
        <p className="mt-2">
          O acesso à sua conta é protegido por autenticação (senha com hash ou
          link de login por e-mail) e tráfego criptografado (HTTPS).
          Trabalhamos para manter boas práticas de segurança, mas não
          prometemos criptografia de ponta a ponta, anonimato nem
          certificações que ainda não implementamos. Em caso de incidente de
          segurança que possa gerar risco relevante, comunicaremos a ANPD e os
          titulares afetados nos termos do art. 48 da LGPD.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">7. Contato e encarregado</h2>
        <p className="mt-2">
          Dúvidas sobre privacidade, solicitações de direitos de titular ou
          relato de incidentes:{" "}
          <a href="mailto:contato@ovyapp.com.br" className="underline">
            contato@ovyapp.com.br
          </a>
          .
        </p>

        <h2
          id="extensao-chrome"
          className="mt-10 scroll-mt-24 text-lg font-semibold text-ovy-navy"
        >
          8. Extensão do Ovy para Chrome (WhatsApp Web)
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
          Ovy (seção 2 acima), e não é armazenado de forma permanente. A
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

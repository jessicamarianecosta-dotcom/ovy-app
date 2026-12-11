import Link from "next/link";
import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";
import { getSettings } from "@/lib/settings";

export const metadata = { title: "Termos de Uso" };

export default async function TermosPage() {
  const settings = await getSettings();
  return (
    <div className="flex-1">
      <SiteHeader />
      <article className="mx-auto max-w-2xl px-6 py-16 text-sm leading-relaxed text-gray-600">
        <h1 className="text-2xl font-semibold text-ovy-navy">Termos de Uso</h1>
        <p className="mt-2 text-xs text-gray-400">Última atualização: {new Date().toLocaleDateString("pt-BR")}</p>

        <h2 className="mt-8 text-lg font-semibold text-ovy-navy">1. O serviço</h2>
        <p className="mt-2">
          O Ovy transforma áudios em texto. O plano gratuito inclui{" "}
          {settings.freePlanMinutes} minutos de transcrição por mês; o plano Pro
          inclui {settings.proPlanMinutes} minutos por mês por R${" "}
          {settings.proPlanPriceBrl.toFixed(2).replace(".", ",")}
          /mês. Os limites e preços podem ser ajustados, e qualquer mudança
          será refletida nesta página e no painel do app.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">2. Uso aceitável</h2>
        <p className="mt-2">
          Você é responsável pelo conteúdo dos áudios enviados e por ter
          legitimidade para transcrevê-los, inclusive quando contêm a voz ou
          dados de terceiros (ex.: áudios recebidos de outras pessoas no
          WhatsApp). Não é permitido usar o Ovy para transcrever conteúdo
          ilegal, para vigiar terceiros sem base legal, ou de qualquer forma
          que viole direitos de terceiros ou a legislação aplicável.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">3. Assinatura, cancelamento e reembolso</h2>
        <p className="mt-2">
          A assinatura do plano Pro é cobrada mensalmente via Stripe e pode
          ser cancelada a qualquer momento pelo painel do Ovy; o acesso ao
          plano Pro continua até o fim do período já pago, sem reembolso
          proporcional do período em curso, exceto quando a lei exigir o
          contrário. Pacotes avulsos de minutos são compra única, não
          reembolsável após o consumo, e não expiram por tempo.
        </p>
        <p className="mt-2">
          Nos termos do art. 49 do Código de Defesa do Consumidor, se você
          contratou o Ovy fora do estabelecimento comercial (ex.: pela
          internet), tem direito a se arrepender da compra em até 7 dias
          corridos da contratação, com reembolso integral, desde que o plano
          ainda não tenha sido efetivamente utilizado além de testes
          razoáveis.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">4. Limites técnicos e disponibilidade</h2>
        <p className="mt-2">
          Cada transcrição aceita áudios de até 2 minutos, dentro do limite de
          minutos do seu plano. Esses limites podem mudar conforme evoluirmos
          o serviço, com aviso nesta página. O Ovy depende de provedores
          externos (ex.: motor de transcrição, hospedagem) e não garante
          disponibilidade ininterrupta; indisponibilidades eventuais não dão
          direito a indenização, salvo falha grave e comprovada imputável ao
          Ovy.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">5. Propriedade intelectual</h2>
        <p className="mt-2">
          O software, a marca Ovy e sua identidade visual pertencem ao Ovy. O
          texto resultante da transcrição do seu próprio áudio pertence a
          você. O Ovy não reivindica direitos sobre o conteúdo transcrito.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">6. Limitação de responsabilidade</h2>
        <p className="mt-2">
          O Ovy é uma ferramenta de apoio para transcrição automática de
          áudio; a transcrição pode conter erros e não substitui conferência
          humana, principalmente quando usada para fins profissionais,
          jurídicos ou médicos. Dentro dos limites da lei, o Ovy não se
          responsabiliza por decisões tomadas com base no texto transcrito
          nem por conteúdo de áudios enviados por você ou terceiros.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">7. Foro e legislação aplicável</h2>
        <p className="mt-2">
          Estes termos são regidos pela legislação brasileira, inclusive o
          Código de Defesa do Consumidor e o Marco Civil da Internet. Fica
          eleito o foro do domicílio do consumidor para dirimir eventuais
          controvérsias, conforme autoriza a lei.
        </p>

        <h2 className="mt-6 text-lg font-semibold text-ovy-navy">8. Contato</h2>
        <p className="mt-2">
          Dúvidas, cancelamentos ou reembolsos:{" "}
          <a href="mailto:contato@ovyapp.com.br" className="underline">
            contato@ovyapp.com.br
          </a>
          .
        </p>

        <Link href="/" className="mt-10 inline-block text-sm font-medium text-ovy-navy underline">
          Voltar para a página inicial
        </Link>
      </article>
      <SiteFooter />
    </div>
  );
}

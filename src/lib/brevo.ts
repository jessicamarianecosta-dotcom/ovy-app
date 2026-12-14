/**
 * Envio de e-mail transacional via API REST da Brevo (sem SDK — só fetch).
 * Usa o remetente autenticado contato@ovyapp.com.br (domínio verificado via
 * DKIM/DMARC na Brevo).
 *
 * Requer BREVO_API_KEY no ambiente — ainda NÃO configurada na Vercel deste
 * projeto (ver README/relatório de integração).
 *
 * NOTA IMPORTANTE sobre autenticação: a OVY usa Auth.js (NextAuth) com o
 * provider "Resend" (ver src/auth.ts) para o magic-link de login — não
 * Supabase Auth. O Auth.js Email provider espera uma função de envio
 * compatível com seu adapter específico; o provider "Resend" do Auth.js
 * chama a API do Resend diretamente, não aceita um client arbitrário via
 * parâmetro simples. Trocar o magic-link para a Brevo exigiria trocar para
 * o Email provider genérico do Auth.js (transporte SMTP via nodemailer,
 * apontando para o relay da Brevo) — isso é uma mudança na configuração de
 * autenticação, fora do escopo deste arquivo, e não foi feita aqui para não
 * mexer no fluxo de login sem validação explícita.
 *
 * Esta função serve para e-mails transacionais que NÃO são o magic-link de
 * login: confirmações de pagamento (Stripe), avisos de plano, notificações
 * do sistema, etc.
 */
export async function sendBrevoEmail(params: {
  to: string
  subject: string
  html: string
  from?: string
  fromName?: string
}): Promise<{ ok: boolean; error?: string; messageId?: string }> {
  const apiKey = process.env.BREVO_API_KEY
  if (!apiKey) {
    console.warn('[brevo] BREVO_API_KEY not set — skipping send')
    return { ok: false, error: 'BREVO_API_KEY não configurada' }
  }

  const senderEmail = params.from ?? process.env.BREVO_SENDER_EMAIL ?? 'contato@ovyapp.com.br'
  const senderName = params.fromName ?? 'Ovy'

  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: params.to }],
        subject: params.subject,
        htmlContent: params.html,
      }),
    })
    if (!res.ok) {
      const body = await res.text().catch(() => '')
      console.error('[brevo] error:', res.status, body)
      return { ok: false, error: `Brevo respondeu ${res.status}: ${body}` }
    }
    const data = await res.json().catch(() => ({}))
    return { ok: true, messageId: data?.messageId }
  } catch (err: any) {
    console.error('[brevo] network error:', err)
    return { ok: false, error: err?.message ?? 'Erro ao enviar e-mail' }
  }
}

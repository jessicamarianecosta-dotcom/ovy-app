# Plano de resposta a incidentes de segurança

Escopo: vazamento ou acesso indevido a dados de usuários do Ovy (contas,
histórico de transcrições, chaves de API, dados de cobrança) ou
comprometimento da infraestrutura (Vercel, Turso, conta Stripe/Groq/Resend,
repositório de código).

## 1. Detecção

Fontes possíveis: alerta de provedor (Vercel/Turso/Stripe/GitHub), relato de
usuário, monitoramento de uso anômalo de minutos/API, acesso não autorizado
ao painel admin.

## 2. Contenção imediata (primeiras horas)

- Revogar/rotacionar credenciais comprometidas: `GROQ_API_KEY`,
  `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `AUTH_SECRET`,
  `TURSO_AUTH_TOKEN`, `AUTH_RESEND_KEY`.
- Se a chave de API de usuários (`users.apiKey`) foi exposta em massa
  (ex.: vazamento de banco): forçar regeneração de todas as chaves
  (`UPDATE users SET api_key = NULL` + comunicar usuários para gerarem nova
  chave antes de voltar a usar a extensão).
- Se credenciais de administrador (`isAdmin`) foram comprometidas: remover o
  acesso admin da conta afetada e trocar `AUTH_SECRET` (invalida sessões).
- Isolar a causa: branch/deploy problemático → rollback no Vercel; dependência
  comprometida → remover/atualizar.

## 3. Avaliação

- Quais dados foram afetados (ver tabela de `02-retencao-exclusao.md`)?
- Quantos titulares?
- Há risco relevante a direitos e liberdades dos titulares (art. 48 da
  LGPD)? Vazamento de e-mail/telefone/texto de transcrições = sim, em
  princípio.

## 4. Comunicação (se risco relevante confirmado)

- **ANPD**: comunicar em prazo razoável (recomendação de mercado: até 2 dias
  úteis da ciência, quando viável), com natureza dos dados, titulares
  afetados, medidas técnicas já tomadas e de segurança adotadas.
- **Titulares afetados**: e-mail direto, em linguagem simples, explicando o
  que aconteceu, quais dados, o que já foi feito e o que o titular deve fazer
  (ex.: trocar senha, gerar nova chave de API).
- Não é necessário anunciar publicamente incidentes de baixo risco ou já
  contidos sem exposição real de dados.

## 5. Pós-incidente

- Registrar: linha do tempo, causa raiz, dados afetados, ações tomadas,
  lições aprendidas.
- Corrigir a causa raiz no código/infra antes de considerar encerrado.

## Contatos de emergência dos provedores

- Vercel: suporte via dashboard.
- Turso: suporte via dashboard/Discord.
- Stripe: dashboard → Suporte (pagamentos comprometidos pedem contato
  imediato).
- Groq: suporte via console.

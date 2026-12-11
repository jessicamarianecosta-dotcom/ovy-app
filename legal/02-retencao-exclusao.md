# Política de retenção e exclusão de dados (interna)

Baseada no comportamento real do código (`src/lib/transcribe-service.ts`,
`src/db/schema.ts`) em 2026-12-11.

| Dado | Onde fica | Retenção | Exclusão |
|---|---|---|---|
| Arquivo de áudio enviado | Memória do processo (buffer), nunca gravado em disco/DB | Até o fim da requisição (segundos) | Automática, por não persistir |
| Texto transcrito (literal + organizado + editado) | Tabela `transcriptions` (Turso) | Até o usuário excluir a transcrição ou a conta | Usuário: botão excluir no histórico (`DELETE /api/transcriptions/[id]`). Conta: sob pedido, em até 30 dias |
| E-mail, telefone, nome, hash de senha | Tabela `users` | Enquanto a conta existir | Sob pedido de encerramento de conta |
| Chave de API | Tabela `users.apiKeyHash` (hash HMAC-SHA256, não reversível) + `apiKeyLastFour` (últimos 4 caracteres, só para exibição); contas antigas ainda podem ter um resquício em `users.apiKey` (texto plano, somente leitura/fallback, substituído ao regenerar) | Até ser regenerada ou a conta ser excluída | Regeneração grava só o novo hash, limpa o campo legado em texto plano e invalida a anterior imediatamente |
| Ledger de minutos consumidos | Tabela `minute_ledger` | Mesmo prazo da conta, exceto o necessário para apuração fiscal | — |
| Dados de cobrança (Stripe) | No Stripe, referenciados por `stripeCustomerId` | Conforme política do Stripe + obrigação fiscal brasileira (em geral 5 anos) | Fora do controle direto do Ovy; seguimos o prazo legal fiscal |
| Logs de erro de aplicação | Vercel (stdout/console.error) | Conforme retenção padrão da Vercel | Não contém áudio nem texto transcrito — apenas mensagem de erro e status HTTP |

## Regras

1. Nunca persistir o arquivo de áudio bruto em disco ou em tabela do banco.
2. Exclusão de transcrição pelo usuário é definitiva (`DELETE` real na tabela,
   sem soft-delete) — não há como recuperar depois.
3. Encerramento de conta: apagar em cascata `transcriptions`, `accounts`,
   `sessions`, `minute_ledger` (já configurado via `onDelete: "cascade"` no
   schema) e o registro em `users`, em até 30 dias do pedido, exceto dados
   que a legislação fiscal exija reter (nesse caso, reter apenas o
   mínimo exigido — dados de cobrança, não o conteúdo das transcrições).
4. Backups do banco (se existirem no provedor Turso) seguem o ciclo de
   rotação do próprio provedor; não fazemos backup paralelo de áudio.

## Pendências técnicas identificadas

- Não existe hoje um fluxo automatizado de "encerrar conta" para o usuário
  (depende de contato por e-mail) — ver `03-procedimento-lgpd.md`. Implementar
  um botão de autoatendimento é melhoria recomendada, não bloqueante.

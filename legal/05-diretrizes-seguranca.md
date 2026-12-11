# Diretrizes de segurança e tratamento de dados (interna)

Checklist verificado contra o código em 2026-12-11.

## Já implementado (verificado)

- [x] Permissões do manifest reduzidas ao mínimo: `storage`, `tabCapture`,
      `offscreen`; `host_permissions` restrito ao próprio domínio do backend.
- [x] Nenhuma permissão `<all_urls>`, `webRequest`, `cookies` ou acesso a
      outras abas/sites.
- [x] Autenticação por sessão (cookie JWT) ou chave de API por `Authorization:
      Bearer`, nunca por parâmetro de URL.
- [x] Senhas com hash `bcrypt`, nunca texto plano.
- [x] Webhook do Stripe valida assinatura (`stripe-signature` +
      `STRIPE_WEBHOOK_SECRET`) antes de processar qualquer evento.
- [x] Toda query de transcrição/histórico filtra por `userId` do usuário
      autenticado — sem IDOR encontrado nas rotas revisadas.
- [x] Ações de admin (`setUserPlan`, `updatePlanSettings`) checam
      `admin.isAdmin` no servidor antes de executar.
- [x] Áudio não é persistido em disco/banco — só processado em memória.
- [x] CORS aberto (`*`) apenas na rota `/api/transcribe`, e apenas porque a
      autenticação ali é por header `Authorization` (não por cookie), o que
      evita CSRF mesmo com CORS aberto.

## Riscos identificados (ver relatório da auditoria para detalhe e severidade)

- [ ] `users.apiKey` fica em texto plano no banco (necessário hoje para
      permitir reexibição da chave ao usuário na tela de configurações —
      mudar exige decisão de produto: chave de uso único revelada apenas na
      criação, com hash no banco).
- [ ] Nenhum rate limiting por IP/usuário nas rotas de transcrição além do
      limite de minutos do plano — um usuário free pode fazer muitas
      chamadas pequenas em sequência.
- [ ] APK Android distribuído é build **debug**, não assinado para produção
      — não recomendado para distribuição pública contínua.
- [ ] Extensão hoje é distribuída por .zip fora da Chrome Web Store
      (sideload) — normal em fase pré-lançamento, mas não deve ser o canal
      final.

## Regras para qualquer nova funcionalidade

1. Nunca logar conteúdo de áudio ou texto transcrito em `console.log`/
   `console.error` — só mensagens de erro técnico e status HTTP.
2. Toda nova rota que leia/escreva dado de usuário deve filtrar por
   `userId` da sessão/chave autenticada — nunca confiar em ID vindo do
   cliente sem checar posse.
3. Segredos (chaves de API de provedores, `AUTH_SECRET`, `STRIPE_SECRET_KEY`)
   só em variáveis de ambiente do servidor — nunca em código, nunca em
   variável `NEXT_PUBLIC_*`.
4. Qualquer novo provedor externo que receba áudio ou texto de usuário deve
   ser listado na Política de Privacidade (seção 3) antes de ir ao ar.

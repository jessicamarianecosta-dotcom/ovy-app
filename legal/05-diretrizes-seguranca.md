# Diretrizes de segurança e tratamento de dados (interna)

Checklist verificado contra o código em 2026-12-11; atualizado na Fase 2 da
auditoria (correções técnicas aplicadas).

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
- [x] **(Fase 2)** `users.apiKey` deixou de ser gravado em texto plano:
      chaves novas/regeneradas só gravam HMAC-SHA256 (`apiKeyHash`) + últimos
      4 caracteres para exibição; a chave completa só é mostrada uma vez, no
      momento da geração (ver `src/lib/api-key-auth.ts`,
      `src/components/api-key-card.tsx`). Chaves antigas (texto plano) ainda
      autenticam até o usuário regenerar — compatibilidade, não uma falha nova.
- [x] **(Fase 2)** Rate limiting por usuário e por IP em `/api/transcribe`
      (15/min por usuário, 30/min por IP) e `/api/share-target`
      (15/min por usuário), além de limite de tentativas de login por e-mail
      e por IP (proteção de força bruta) — `src/lib/rate-limit.ts`.
- [x] **(Fase 2)** Removido `/api/extension/transcribe-chunk`: endpoint
      autenticado por API key que chamava o Groq diretamente **sem checar
      nem descontar minutos do plano** e sem estar referenciado por nenhum
      cliente (extensão, Android ou web) — superfície de abuso sem uso real,
      eliminada.

## Riscos identificados (ver relatório da auditoria para detalhe e severidade)

- [x] **(Fase 2 — corrigido)** APK Android público era assinado com a
      **keystore de debug do Android, com senha pública e conhecida**
      (`android`/`androiddebugkey`) — qualquer pessoa podia gerar um APK
      malicioso assinado com a mesma identidade e distribuí-lo como
      "atualização" do Ovy. Gerada uma keystore de release própria (entregue
      ao usuário fora do repositório) e configurado `android/app/build.gradle.kts`
      + `.github/workflows/android-build.yml` para assinar e distribuir a
      build de **release** assim que os 4 secrets `RELEASE_*` forem
      configurados no GitHub — até lá, o pipeline continua gerando a build de
      debug (nada quebra). **Pendente de ação do usuário**: configurar os
      secrets (ver `legal/09-fase2-correcoes.md`).
- [ ] Extensão hoje é distribuída por .zip fora da Chrome Web Store
      (sideload) — normal em fase pré-lançamento, mas não deve ser o canal
      final.
- [ ] Sem WAF/anti-bot dedicado na frente do `/api/transcribe` — o rate
      limiting (Fase 2) reduz abuso automatizado simples, mas não substitui
      proteção de borda (ex.: Vercel Firewall/Bot Management) para tráfego em
      maior escala.
- [x] **(Finalização)** `DEBUG_ROUTE_SECRET` e `REPLICATE_API_TOKEN`
      (variáveis de ambiente na Vercel) confirmadas obsoletas e
      neutralizadas (valor rotacionado para placeholder inerte); exclusão
      definitiva pelo painel da Vercel é ação pendente do usuário (ver
      `legal/09-fase2-correcoes.md`, seção 8).
- [ ] Não há suíte de testes automatizados no projeto — build (`next build`)
      e lint (`eslint`) cobrem erros de tipo e de código, mas não
      comportamento; recomendação para depois do lançamento, não bloqueante.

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

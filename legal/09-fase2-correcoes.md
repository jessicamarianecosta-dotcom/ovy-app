# Fase 2 — correções técnicas aplicadas (2026-12-11)

## 1. Chave de API — armazenamento seguro

- **Antes**: `users.apiKey` guardava a chave em texto plano; a tela de
  configurações reexibia a chave inteira sempre que a página carregava.
- **Agora**: só o HMAC-SHA256 da chave é gravado (`users.apiKeyHash`,
  segredo = `AUTH_SECRET`), mais os últimos 4 caracteres
  (`users.apiKeyLastFour`) para o usuário reconhecer a chave na tela. A chave
  completa só aparece **uma vez**, logo após ser gerada — depois disso só é
  mostrado `ovy_••••••••••••••••••••abcd`.
- **Compatibilidade**: contas que geraram a chave antes desta correção
  continuam autenticando normalmente pela coluna legada `apiKey` (texto
  plano) até regenerarem a chave — não quebra quem já configurou a extensão.
  Ao regenerar, a coluna legada é apagada.
- Arquivos: `src/db/schema.ts`, `src/lib/api-key-auth.ts`,
  `src/app/(dashboard)/configuracoes/actions.ts`, `src/components/api-key-card.tsx`,
  `src/app/(dashboard)/configuracoes/page.tsx`, `src/app/(dashboard)/comecar/page.tsx`.
- Migração gerada em `drizzle/0003_tired_professor_monster.sql`; **não
  depende dela** para funcionar — `api-key-auth.ts` cria as colunas sozinho
  na primeira chamada (mesmo padrão já usado para `app_settings`), então
  funciona mesmo sem rodar `npm run db:push` manualmente contra o Turso de
  produção.

## 2. Rate limiting e proteção contra abuso

- Tabela `rate_limits` (auto-criada, mesmo padrão acima) com janela fixa por
  chave (usuário, IP ou e-mail).
- `/api/transcribe`: 15 requisições/minuto por usuário + 30/minuto por IP.
- `/api/share-target`: 15 requisições/minuto por usuário (mesmo contador do
  item acima — é o mesmo usuário, mesmo limite).
- Login por senha (`src/auth.ts`): 10 tentativas/5min por e-mail tentado +
  20/5min por IP — reduz força bruta de senha.
- Arquivo novo: `src/lib/rate-limit.ts`.
- **Não implementado** (fora do escopo técnico simples): proteção de borda
  tipo WAF/CAPTCHA para tráfego em grande escala — ver `05-diretrizes-seguranca.md`.

## 3. Endpoint sem medição removido

- `/api/extension/transcribe-chunk` chamava o Groq diretamente, sem checar
  nem descontar minutos do plano, e **não era chamado por nenhum cliente**
  (extensão, Android ou app web) — confirmado por busca no repositório.
  Removido por ser superfície de abuso sem função real.

## 4. Android — keystore de debug pública usada em distribuição pública

- **Risco**: `android/debug.keystore` tem senha pública e padrão do Android
  (`android`/`androiddebugkey`, conhecida de qualquer pessoa) e era usada
  para assinar o APK distribuído publicamente via GitHub Releases — qualquer
  um pode gerar um APK malicioso com a mesma assinatura e distribuí-lo como
  "atualização" do Ovy, e o Android aceitaria.
- **Correção preparada**: gerada uma keystore de release própria (RSA 4096,
  validade 30 anos), entregue a você fora do Git (arquivo + senhas enviados
  separadamente — nunca cole essas senhas em um commit ou issue). `android/app/build.gradle.kts`
  agora só usa uma `signingConfig` de release se as 4 variáveis
  `RELEASE_KEYSTORE_PATH`, `RELEASE_STORE_PASSWORD`, `RELEASE_KEY_ALIAS`,
  `RELEASE_KEY_PASSWORD` existirem — sem elas, nada muda. `.github/workflows/android-build.yml`
  passa a gerar e publicar a build de **release** assinada assim que os
  secrets abaixo existirem no repositório GitHub; até lá, continua publicando
  a build de debug de sempre, agora com um aviso explícito nas notas da
  release.
- **Ação pendente sua** (não posso fazer por você — exige acesso à conta do
  GitHub): em Settings → Secrets and variables → Actions do repositório,
  criar os 4 secrets com os valores do arquivo que te enviei
  (`credenciais-NAO-COMMITAR.txt`): `RELEASE_KEYSTORE_BASE64`,
  `RELEASE_KEY_ALIAS`, `RELEASE_STORE_PASSWORD`, `RELEASE_KEY_PASSWORD`.
  Depois disso, o próximo build já sai assinado como release.
- Guarde a keystore e as senhas em um cofre/gerenciador de senhas. Se for
  perdida, não dá para publicar atualização nenhuma no mesmo app depois —
  nem no GitHub Release, nem (quando chegar lá) na Play Store.

## 5. Groq, retenção e documentação jurídica

- Confirmado (pesquisa em fontes oficiais do Groq): a empresa declara não
  treinar modelos com dados de prompt/resposta de API e não reter dados de
  inferência por padrão, com opção de "Zero Data Retention" no console —
  mas a própria página tem uma inconsistência interna (meta-descrição ainda
  cita 30 dias). Documentado com ressalva em `legal/06-termos-fornecedores.md`,
  com recomendação de ativar Zero Data Retention e pedir confirmação por
  escrito do Groq antes de comercializar em escala.
- `.env.example` e `README.md` corrigidos (já sem menção a Replicate) —
  consistência entre código e documentos jurídicos confirmada.
- Retenção/exclusão de áudio e transcrições: comportamento já confirmado na
  Fase 1 (áudio nunca persiste; texto fica até exclusão) — sem mudança
  necessária, documentado em `legal/02-retencao-exclusao.md`.

## 6. Testes de regressão

- `npx next build` completo (TypeScript + build de produção) sem erros após
  todas as mudanças de código.
- Lint (`eslint`) limpo nos arquivos alterados.
- Script de smoke test (fora do repositório, banco SQLite local descartável)
  validou: lookup de chave por hash, fallback de chave legada em texto
  plano, limpeza da chave legada após regenerar, e o contador de rate limit
  (15 permitidas / 5 bloqueadas em 20 tentativas, limite=15) — nenhum teste
  tocou o banco de produção.
- Não há suíte de testes automatizados no projeto (não existia antes desta
  auditoria) — recomendação, não bloqueante, registrada em
  `legal/05-diretrizes-seguranca.md`.

## 7. Zero Data Retention (Groq) — 2026-12-11

Usuário confirmou ter ativado o toggle "ZDR de APIs de Inferência" na conta
Groq usada em produção pela OVY. Cobre os dois endpoints/modelos que a OVY
usa (`whisper-large-v3-turbo` via `/audio/transcriptions`,
`gpt-oss-20b` via `/chat/completions`). Política de Privacidade e
`legal/06-termos-fornecedores.md` atualizados com linguagem comprovável
("reduzimos ao mínimo oferecido pelo fornecedor", não "garantimos zero").
Pendências em aberto, sem alteração de código: (a) confirmar que o
toggle foi ativado no mesmo projeto/conta da `GROQ_API_KEY` de produção;
(b) obter confirmação por escrito do suporte Groq sobre a exceção de
retenção de 30 dias para abuso/segurança sob ZDR.

## 8. Variáveis de ambiente obsoletas na Vercel — 2026-12-11

- `DEBUG_ROUTE_SECRET`: confirmado por histórico do Git que só era usada por
  duas rotas de debug já removidas em 21/11/2026 (commit `f4c8174`). Valor
  rotacionado para um placeholder aleatório inerte e tipo alterado de
  "Plain Text" para "Sensitive" (a Vercel sinalizava `readable-secret`;
  deixou de sinalizar após a correção).
- `REPLICATE_API_TOKEN`: confirmado sem nenhuma referência no código atual
  (provedor de transcrição trocado para Groq). Valor também rotacionado
  para um placeholder inerte. A visibilidade dessa variável não pôde ser
  elevada para "Sensitive" pela ferramenta disponível nesta sessão (ela já
  existia como "Encrypted"/visibilidade "config", e a API da Vercel exige
  trocar os dois ao mesmo tempo); valor real já neutralizado, então o risco
  prático é baixo.
- `GROQ_API_KEY` não foi tocada em nenhum momento desse processo.
- **Ação pendente sua**: excluir as duas variáveis definitivamente pelo
  painel da Vercel (Settings → Environment Variables) — não existe hoje uma
  ferramenta de exclusão nesta sessão. Se `REPLICATE_API_TOKEN` corresponder
  a uma chave real ainda ativa em replicate.com, revogue-a lá também (girar
  o valor na Vercel não revoga o token na Replicate).
- Nenhum deploy foi disparado; nenhuma rota atual lê essas variáveis, então
  não há impacto funcional.

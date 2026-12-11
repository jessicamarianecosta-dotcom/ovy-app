# Aviso de privacidade para o primeiro uso

Exibir uma única vez — no popup da extensão (antes do primeiro "Salvar
chave") e/ou na página `/comecar` do app — e registrar o aceite (ex.:
`localStorage`/flag no usuário) para não repetir.

## Texto sugerido (curto, para popup/onboarding)

> **Antes de começar:** ao clicar em "Transcrever", o Ovy grava só o áudio da
> mensagem clicada (processado localmente na aba do WhatsApp Web) e o envia
> aos nossos servidores para gerar o texto. O áudio é descartado logo depois;
> o texto fica salvo no seu histórico, visível só para você, até que você o
> exclua. Se o áudio tiver a voz ou dados de outra pessoa, você é responsável
> por ter base legal para transcrevê-lo. Saiba mais na nossa
> [Política de Privacidade](/privacidade#extensao-chrome).

## Onde implementar (pendente de autorização para alterar UI)

- Extensão: `extension/popup.html` — um parágrafo fixo + link, exibido sempre
  (não precisa de aceite bloqueante, pois não há tratamento de dados antes do
  clique em "Transcrever").
- App/PWA: página `/comecar` já existe (`src/app/(dashboard)/comecar/page.tsx`)
  — incluir o mesmo aviso lá, no fluxo de primeiro acesso.

Não é tecnicamente um "consentimento" no sentido da LGPD (a base legal é
execução de contrato, não consentimento — ver Política de Privacidade, seção
2), e sim um aviso de transparência. Não bloquear o uso do produto esperando
clique em "aceito": isso está liberado para implementação futura, pendente de
decisão de produto (altera UI).

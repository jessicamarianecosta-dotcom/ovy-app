# Textos para publicação na Chrome Web Store

Baseados no manifest real (`extension/manifest.json`, v0.4.0) e no
funcionamento verificado no código. Ajustar nomes/contatos antes de enviar;
nenhum campo aqui foi marcado como "concordo" em nome do usuário — isso exige
login na conta de desenvolvedor Chrome Web Store, que só o próprio usuário
pode fazer.

## Único propósito (Single purpose) — obrigatório pela política da Google

> Adicionar um botão de transcrição a mensagens de áudio individuais do
> WhatsApp Web, convertendo em texto apenas o áudio que o usuário escolher
> clicar.

## Descrição pública (até 132 caracteres — resumo curto)

> Transcreve em texto a mensagem de áudio do WhatsApp Web que você clicar. Rápido, simples, sob seu controle.

## Descrição pública completa

> O Ovy adiciona um botão "Transcrever" ao lado de cada mensagem de áudio no
> WhatsApp Web (web.whatsapp.com). Ao clicar, o Ovy grava apenas o áudio da
> mensagem escolhida e envia para transcrição — o texto aparece ali mesmo, ao
> lado da mensagem, e fica salvo no seu histórico no site do Ovy.
>
> O Ovy não lê suas conversas, contatos ou mídias: ele só age quando você
> clica, e só na mensagem que você clicou.
>
> Requer uma conta gratuita em ovy-app.vercel.app para gerar sua chave de
> acesso. O plano gratuito inclui minutos de transcrição por mês; há um
> plano pago para uso maior.
>
> Política de Privacidade: https://ovy-app.vercel.app/privacidade#extensao-chrome

## Justificativa de permissões (formulário "Justificação de uso de permissões")

- **storage**: "Usado para guardar, só localmente no navegador do usuário, a
  chave de API pessoal do Ovy, necessária para identificar a conta ao enviar
  o áudio para transcrição. Nenhum outro dado é salvo com essa permissão."
- **tabCapture**: "Usado exclusivamente para gravar o áudio de saída da aba
  do WhatsApp Web, e somente no momento em que o usuário clica no botão
  Transcrever de uma mensagem específica. É a única forma técnica de obter
  esse áudio, pois o WhatsApp Web o reproduz internamente sem expor uma tag
  <audio> comum."
- **offscreen**: "Exigido pelo Manifest V3 do Chrome para processar, fora da
  página visível, o áudio capturado por tabCapture antes de enviá-lo para
  transcrição."
- **host_permissions (https://ovy-app.vercel.app/\*)**: "Permite que a
  extensão envie o áudio capturado para os servidores do Ovy, que fazem a
  transcrição, e receba de volta o texto. Nenhum outro domínio é acessado
  pela extensão."

## Categorias de dados coletados (formulário de privacidade da Web Store)

Marcar como coletado (a confirmar login na conta antes do envio):

- **Áudio ou outras entradas de áudio**: sim — áudio da mensagem clicada,
  enviado ao servidor do Ovy para transcrição e descartado após o
  processamento (não persistido como arquivo).
- **Dados pessoais** (e-mail): indiretamente, apenas porque a conta Ovy
  (criada fora da extensão, no site) usa e-mail; a extensão em si só guarda a
  chave de API, não o e-mail.
- **Dados de uso do site da web**: não.
- **Localização, histórico de navegação, histórico de pesquisa**: não
  coletados.

Declarar explicitamente: "Não vendo nem transfiro dados de usuário para fins
alheios ao propósito único do produto" e "Não uso os dados para determinar
crédito ou para fins de cobrança não relacionados" — ambos verdadeiros pelo
código atual.

## Informações de contato do desenvolvedor

- E-mail de suporte público: contato@ovyapp.com.br
- Site: https://ovy-app.vercel.app
- Política de Privacidade: https://ovy-app.vercel.app/privacidade

## Pendências que hoje impedem a publicação

1. Confirmar conta de desenvolvedor Chrome Web Store (taxa única de registro,
   login do próprio usuário — não pode ser feito por aqui).
2. Capturas de tela da extensão em uso (mín. 1, recomendado 3–5) — não geradas
   nesta auditoria por depender de sessão real logada no WhatsApp Web.
3. Preencher o formulário de práticas de dados (Data safety) dentro do
   painel do desenvolvedor, usando o texto acima como base.
4. Confirmar se o ícone/nome não geram confusão de afiliação com o WhatsApp —
   a política da Google proíbe sugerir parceria oficial. O ícone atual (logo
   "Ovy" próprio, sem elementos visuais do WhatsApp) já está em conformidade;
   evitar usar o termo "WhatsApp" de forma destacada no ícone ou no nome de
   um jeito que pareça produto oficial (o nome atual, "Ovy — Transcrever
   WhatsApp Web", é uso nominativo descritivo, geralmente aceito, mas a
   palavra "WhatsApp" não deve aparecer no ícone). Rodapé do site já inclui
   aviso de que o Ovy não tem vínculo oficial (Fase 1).

## Atualização Fase 2 (2026-12-11)

Itens técnicos que embasavam o formulário de privacidade foram reforçados:
chave de API deixou de ficar em texto plano no servidor, e há rate limiting
contra abuso em todas as rotas de transcrição (ver `09-fase2-correcoes.md`).
Nenhuma declaração deste documento precisou mudar — o comportamento real já
era (e continua sendo) o descrito acima.

# Cláusulas necessárias para fornecedores e prestadores (operadores LGPD)

Aplicável aos provedores que hoje processam dados de usuários do Ovy: Groq
(transcrição), Resend (e-mail), Vercel (hospedagem), Turso (banco de dados),
Stripe (pagamentos). **Revisão de advogado obrigatória** antes de formalizar
qualquer contrato ou aceite de termos com esses fornecedores que envolva
dados pessoais de usuários brasileiros.

## Cláusulas mínimas a buscar (ou confirmar que já constam) nos termos de cada fornecedor

1. **Qualificação como operador**: o fornecedor trata os dados apenas
   conforme instruções do Ovy (controlador) e para a finalidade contratada,
   nunca para finalidade própria (ex.: treinar modelos de IA com os áudios).
   Verificar especificamente na política do Groq se há cláusula de uso dos
   dados de entrada para treinamento — se houver, negociar opt-out ou avaliar
   substituição do fornecedor.
2. **Confidencialidade** dos dados recebidos (áudio, texto transcrito,
   e-mail, dados de cobrança).
3. **Transferência internacional**: se o fornecedor processa dados fora do
   Brasil, deve oferecer garantias equivalentes às exigidas pelo art. 33 da
   LGPD (ex.: cláusulas-padrão contratuais, certificação, ou país com nível
   de proteção adequado).
4. **Segurança**: medidas técnicas e administrativas compatíveis com o risco
   (criptografia em trânsito, controle de acesso).
5. **Notificação de incidente**: obrigação do fornecedor de avisar o Ovy sem
   demora injustificada em caso de incidente de segurança que afete os dados
   repassados.
6. **Exclusão/devolução** dos dados ao fim do contrato ou mediante
   solicitação.
7. **Subcontratação**: vedar ou exigir aprovação prévia para subcontratação
   do tratamento de dados a terceiros.
8. **Auditoria/evidência**: direito do Ovy de solicitar evidências razoáveis
   de conformidade.

## Situação atual por fornecedor (pesquisado em 2026-12-11; confirmar com advogado antes de contrato formal)

- **Groq** — recebe o áudio bruto da mensagem e o texto gerado; é o
  fornecedor mais sensível (conteúdo integral da comunicação). Pela
  documentação pública do Groq ([Your Data](https://console.groq.com/docs/your-data),
  [Privacy Policy](https://groq.com/privacy)): a empresa declara que **não
  treina nem ajusta modelos com prompts/respostas de clientes de API**. O
  tratamento vinculante está no "Groq Services Agreement" + "Data Processing
  Addendum" do Groq (não a privacy policy) — ainda não obtidos/revisados;
  **pendente de revisão de advogado antes de comercializar em escala**.

  **Zero Data Retention (ZDR) — status em 2026-12-11:**
  - ✅ **Confirmado pelo usuário**: o toggle "ZDR de APIs de Inferência" foi
    ativado no console do Groq, na conta cuja chave (`GROQ_API_KEY`) é usada
    em produção pela OVY. Isso cobre, por categoria de endpoint ("inference"),
    tanto `/openai/v1/audio/transcriptions` (transcrição,
    `whisper-large-v3-turbo`) quanto `/openai/v1/chat/completions`
    (organização de texto, `gpt-oss-20b`) — os dois únicos endpoints/modelos
    Groq que a OVY usa (`src/lib/groq.ts`). Nenhum uso de batch ou
    fine-tuning (não afetados pelo ZDR e não usados pela OVY).
  - ⚠️ **Não verificável a partir daqui** (exige acesso ao console, que esta
    sessão não tem): se a conta/projeto onde o toggle foi ativado é
    exatamente a mesma conta/projeto da `GROQ_API_KEY` configurada no Vercel
    de produção. Contas Groq podem ter múltiplos projetos com chaves
    diferentes — confirme no console que a chave ativa em produção pertence
    ao mesmo projeto onde o ZDR aparece ligado.
  - ⚠️ **Ainda sem confirmação por escrito do Groq**: a documentação pública
    do Groq é internamente inconsistente sobre uma retenção de até 30 dias
    para "confiabilidade do sistema e monitoramento de abuso" — não ficou
    claro, nas fontes públicas consultadas, se essa exceção de 30 dias
    **continua valendo mesmo com o ZDR ativado** ou se é eliminada por ele.
    Recomendo abrir chamado no suporte do Groq pedindo confirmação por
    escrito de que: (a) o ZDR está ativo para a conta/projeto correto; (b)
    o que acontece com a retenção de 30 dias de abuso/segurança sob ZDR.
    **Enquanto essa confirmação não chegar, trate a retenção do Groq como
    "reduzida ao mínimo oferecido pelo fornecedor", não como "zero
    garantido".**
- **Stripe** — DPA específico para o Brasil publicado em
  [stripe.com/en-br/legal/dpa](https://stripe.com/en-br/legal/dpa), com um
  "Supplier Data Transfers Addendum" que inclui cláusulas-padrão (SCC)
  brasileiras para transferência internacional sob a LGPD. Stripe atua como
  operador para processar pagamentos e como controlador para outras
  finalidades próprias; lista de subprocessadores publicada em
  [stripe.com/br/legal/preview/service-providers](https://stripe.com/br/legal/preview/service-providers).
  Adequação já amplamente documentada (PCI-DSS etc.).
- **Vercel** — DPA público em [vercel.com/legal/dpa](https://vercel.com/legal/dpa),
  mas o texto vigente parece se aplicar a clientes dos planos **Pro e
  Enterprise** — confirmar se a conta do Ovy está nesse nível de plano (não
  no Hobby), pois a cobertura do DPA para o plano Hobby é ambígua nas fontes
  públicas disponíveis. Papel: Vercel como operador dos dados processados a
  pedido do Ovy; dados da própria conta Ovy (cobrança, cadastro) tratados pela
  Vercel como controladora, fora do DPA.
- **Resend, Turso** — confirmar existência de Data Processing Agreement (DPA)
  disponível publicamente e aceitá-lo formalmente quando aplicável; não
  pesquisado em detalhe nesta fase.

## Para novos fornecedores

Nenhum fornecedor novo que receba áudio ou texto de usuários deve ser
contratado sem: (a) checar política de privacidade/DPA do fornecedor, (b)
atualizar a seção 3 da Política de Privacidade do Ovy, (c) se for alteração
relevante, avaliar necessidade de aviso aos usuários.

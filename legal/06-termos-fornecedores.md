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

## Situação atual por fornecedor (a confirmar com o advogado)

- **Groq** — recebe o áudio bruto da mensagem e o texto gerado. Maior
  sensibilidade de todos os fornecedores (conteúdo integral da comunicação).
  Verificar explicitamente a política de retenção/uso de dados de entrada do
  Groq antes de comercializar em escala.
- **Stripe** — fornecedor com adequação já amplamente documentada
  publicamente (PCI-DSS, etc.); ainda assim, confirmar DPA vigente.
- **Resend, Vercel, Turso** — confirmar existência de Data Processing
  Agreement (DPA) disponível publicamente e aceitá-lo formalmente quando
  aplicável.

## Para novos fornecedores

Nenhum fornecedor novo que receba áudio ou texto de usuários deve ser
contratado sem: (a) checar política de privacidade/DPA do fornecedor, (b)
atualizar a seção 3 da Política de Privacidade do Ovy, (c) se for alteração
relevante, avaliar necessidade de aviso aos usuários.

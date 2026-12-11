# Marca e comercialização — notas (não substitui consulta a advogado/INPI)

## Registro da marca "Ovy" no INPI

- Antes de registrar, fazer busca prévia de anterioridade no sistema do INPI
  (https://busca.inpi.gov.br) nas classes relevantes (ex.: classe 42 —
  serviços de software/SaaS; eventualmente classe 9 — software). Isso não foi
  feito nesta auditoria (requer consulta à base oficial, recomendável com
  apoio de advogado especializado em propriedade industrial).
- "Ovy" é curto e comum o suficiente para haver risco de conflito com marcas
  já registradas em nichos próximos (ex.: apps de voz/áudio/produtividade) —
  checar antes de investir em marca.

## Uso do nome e identidade visual do WhatsApp

- O ícone atual da extensão não reproduz o logotipo nem as cores
  características do WhatsApp — correto, manter assim.
- O uso da palavra "WhatsApp" no nome ("Ovy — Transcrever WhatsApp Web") é uso
  nominativo para descrever compatibilidade, geralmente tolerado, mas:
  - Não afirmar nem insinuar parceria, patrocínio ou endosso da Meta/WhatsApp
    em nenhum lugar (site, loja, anúncios).
  - Incluir um aviso de isenção, ex.: *"Ovy é um produto independente e não
    tem qualquer vínculo oficial com o WhatsApp ou a Meta."* — recomendado
    adicionar ao rodapé do site e à ficha da Chrome Web Store.
  - Respeitar os Termos de Serviço do WhatsApp/Meta quanto à automação: o Ovy
    não envia mensagens automaticamente nem interage com a API oficial do
    WhatsApp Business — apenas lê áudio já exibido na tela pelo usuário, via
    tabCapture do navegador. Ainda assim, há risco residual de a Meta
    interpretar extensões de terceiros que interagem com o WhatsApp Web como
    violação de seus termos de uso (comum a toda a categoria de extensões
    desse tipo) — risco de bloqueio da conta do usuário no WhatsApp, não do
    Ovy; deixar isso claro nos Termos de Uso do Ovy (já incluído).

## Direitos sobre bibliotecas e código

- Dependências do projeto (Next.js, Drizzle, Stripe SDK, bcryptjs, etc.) usam
  licenças permissivas padrão de mercado (MIT/Apache-2.0 na grande maioria) —
  compatíveis com uso comercial. Não foi feita auditoria linha a linha de
  licenças de cada pacote; recomendado rodar uma ferramenta de SCA (ex.:
  `license-checker`) antes do lançamento comercial formal, uma vez.

## Comercialização — pontos a fechar antes de cobrar

1. Emissão de nota fiscal / CNPJ ativo para receber via Stripe no Brasil.
2. Política de cancelamento e reembolso já inserida nos Termos de Uso
   (direito de arrependimento de 7 dias, CDC art. 49).
3. Canal de atendimento ao consumidor já definido (contato@ovyapp.com.br) —
   avaliar se o volume de clientes vai exigir SAC mais estruturado.
4. Confirmar que o preço exibido já inclui tributos (praxe de mercado no
   Brasil é preço final ao consumidor).

import Link from "next/link";
import { getSettings } from "@/lib/settings";
import { EXTRA_PACKS } from "@/lib/billing-cycle";
import { WhatsappLandingScript } from "@/components/landing/whatsapp-landing-script";
import "./whatsapp-landing.css";

function priceBRL(value: number) {
  return value % 1 === 0 ? String(value) : value.toFixed(2).replace(".", ",");
}

export default async function LandingPage() {
  const settings = await getSettings();
  const cheapestPack = EXTRA_PACKS[0];

  return (
    <div id="wl-root" className="wl">
      <WhatsappLandingScript />

      <header id="wlHeader" className="on-dark">
        <div className="wrap">
          <Link href="/" className="wl-logo">
            O
            <span className="wave">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </span>
            vy
          </Link>
          <nav className="links">
            <a href="#como-funciona">Como funciona</a>
            <a href="#precos">Preços</a>
            <a href="#faq">Perguntas</a>
          </nav>
          <Link href="/entrar" className="btn btn-primary" style={{ padding: "10px 20px", fontSize: 14 }}>
            Testar grátis
          </Link>
        </div>
      </header>

      <section className="hero">
        <div className="wrap">
          <div data-reveal>
            <span className="eyebrow" style={{ color: "#c4b5fd" }}>
              Feito para o WhatsApp
            </span>
            <h1 style={{ marginTop: 16 }}>
              Pare de ouvir
              <br />
              <em>áudio do WhatsApp.</em>
            </h1>
            <p className="lead">
              Transcreva qualquer áudio do WhatsApp em texto — direto no WhatsApp Web, pelo
              computador, ou compartilhando o áudio do seu celular. Rápido, e preciso em número,
              valor e chave Pix, onde a transcrição nativa ainda falha.
            </p>
            <div className="ctas">
              <Link href="/entrar" className="btn btn-primary">
                Testar grátis
              </Link>
              <a href="#como-funciona" className="btn btn-ghost">
                Ver como funciona
              </a>
            </div>
            <div className="trust">
              <span className="dot"></span> {settings.freePlanMinutes} minutos grátis por mês ·
              sem cartão de crédito
            </div>
          </div>

          <div data-reveal style={{ transitionDelay: ".15s" }}>
            <div className="phone" id="phoneMock">
              <div className="bar"></div>
              <div className="share-flow">
                <div className="share-row">
                  <span className="wa-icon">🎙️</span>
                  <span>Áudio recebido no WhatsApp</span>
                  <span className="share-arrow">→</span>
                  <span className="ovy-chip">Ovy</span>
                </div>
                <div className="result-card" id="resultBubble">
                  <div className="result-head">
                    <span className="chk-dot"></span>Transcrição pronta
                  </div>
                  <div className="result-text">
                    <span id="typedText"></span>
                    <span className="typecursor"></span>
                  </div>
                  <div className="result-actions">
                    <div className="raction primary">Copiar texto</div>
                    <div className="raction">Abrir no Ovy</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="wrap">
          <div className="stat" data-reveal>
            <div className="num">
              <span className="counter" data-target="80">
                0
              </span>
              <span className="accent">%</span>
            </div>
            <p>dos brasileiros no WhatsApp mandam mensagens de áudio</p>
          </div>
          <div className="stat" data-reveal style={{ transitionDelay: ".1s" }}>
            <div className="num">
              <span className="counter" data-target="82">
                0
              </span>
              <span className="accent">%</span>
            </div>
            <p>já falaram com alguma empresa por lá</p>
          </div>
          <div className="stat" data-reveal style={{ transitionDelay: ".2s" }}>
            <div className="num">
              1<span className="accent">º</span>
            </div>
            <p>o Brasil é o país que mais envia áudios no mundo</p>
          </div>
        </div>
        <span className="source">Fonte: pesquisa Opinion Box, 2025</span>
      </section>

      <section className="problem section" id="problema">
        <div className="wrap">
          <div className="head" data-reveal>
            <span className="eyebrow">O nativo promete, mas falha</span>
            <h2 style={{ marginTop: 12 }}>A transcrição do WhatsApp ainda deixa buraco</h2>
            <p className="sub">
              A Meta vem liberando aos poucos — mas pra quem atende cliente, isso ainda não
              resolve.
            </p>
          </div>
          <div className="grid-problem" data-reveal-stagger>
            <div className="card-problem">
              <div className="icon">🧮</div>
              <h3>Erra número, nome e chave Pix</h3>
              <p>Justo o que mais importa quando o áudio é de um cliente fechando pedido.</p>
            </div>
            <div className="card-problem">
              <div className="icon">💻</div>
              <h3>Não existe no computador</h3>
              <p>A transcrição nativa só funciona no celular — no WhatsApp Web e Desktop, nada.</p>
            </div>
            <div className="card-problem">
              <div className="icon">🔌</div>
              <h3>Liberação incompleta</h3>
              <p>
                Ainda falta em muitas contas e aparelhos — e já foi relatado sumindo depois de
                aparecer.
              </p>
            </div>
            <div className="card-problem">
              <div className="icon">🏪</div>
              <h3>Instável em conta comercial</h3>
              <p>No WhatsApp Business, o recurso é reportado como menos confiável.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="how section" id="como-funciona">
        <div className="wrap">
          <div data-reveal>
            <h2>Funciona no computador e no celular</h2>
            <p className="sub">Escolha onde você recebe o áudio — o Ovy se adapta.</p>
            <div className="platform-toggle" role="tablist">
              <button className="platform-btn active" data-platform="desktop" type="button">
                💻 No computador
              </button>
              <button className="platform-btn" data-platform="mobile" type="button">
                📱 No celular
              </button>
            </div>
          </div>
          <div className="how-grid">
            <div className="platform-panels">
              <div className="platform-panel active" data-panel="desktop">
                <div className="steps steps-4" data-reveal-stagger>
                  <div className="step">
                    <div className="n">1</div>
                    <h3>Baixe a extensão</h3>
                    <p>Baixe o arquivo da extensão e carregue no Chrome — leva menos de um minuto.</p>
                  </div>
                  <div className="step">
                    <div className="n">2</div>
                    <h3>Conecte sua conta</h3>
                    <p>
                      Copie a chave que aparece no seu painel Ovy e cole na extensão. É só uma
                      vez — ela fica salva.
                    </p>
                  </div>
                  <div className="step">
                    <div className="n">3</div>
                    <h3>Clique em &quot;Transcrever&quot;</h3>
                    <p>Um botão aparece embaixo de cada áudio no WhatsApp Web. Clique só no que importa.</p>
                  </div>
                  <div className="step">
                    <div className="n">4</div>
                    <h3>Leia, copie ou exporte</h3>
                    <p>O texto aparece na hora, fica salvo no seu histórico e pode ser exportado em PDF ou Word.</p>
                  </div>
                </div>
                <div className="step-note">
                  <span className="ic">💡</span>
                  <span>
                    Se o computador reiniciar ou a extensão perder a conexão, é só abrir o ícone
                    do Ovy na barra do Chrome e clicar em salvar de novo — leva dois segundos.
                  </span>
                </div>
              </div>
              <div className="platform-panel" data-panel="mobile">
                <div className="steps">
                  <div className="step">
                    <div className="n">1</div>
                    <h3>Baixe o app e conecte sua conta</h3>
                    <p>Instale o app Ovy pra Android e entre com a mesma conta do site.</p>
                  </div>
                  <div className="step">
                    <div className="n">2</div>
                    <h3>Compartilhe o áudio com o Ovy</h3>
                    <p>No WhatsApp, toque em compartilhar o áudio recebido e escolha o Ovy.</p>
                  </div>
                  <div className="step">
                    <div className="n">3</div>
                    <h3>Receba o texto na hora</h3>
                    <p>Copie direto ou abra no app completo pra editar, salvar e exportar.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="platform-mockup-area">
              <div className="platform-mockup active" data-mockup="desktop">
                <div className="browser-mock" id="browserMock">
                  <div className="browser-bar">
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <div className="url">web.whatsapp.com</div>
                  </div>
                  <div className="wa-web">
                    <div className="wa-msg-audio">
                      <div className="audio-row">
                        <span className="play">▶</span>
                        <span className="wave-static">
                          <span style={{ height: 6 }}></span>
                          <span style={{ height: 14 }}></span>
                          <span style={{ height: 9 }}></span>
                          <span style={{ height: 18 }}></span>
                          <span style={{ height: 11 }}></span>
                          <span style={{ height: 16 }}></span>
                          <span style={{ height: 7 }}></span>
                          <span style={{ height: 13 }}></span>
                        </span>
                        <span className="dur">0:42</span>
                      </div>
                      <div className="transcribe-btn-wrap">
                        <button className="transcribe-btn" id="transcribeBtn" type="button">
                          <span className="tb-label">Transcrever</span>
                        </button>
                      </div>
                      <div className="transcribe-result" id="transcribeResult">
                        <span id="waTypedText"></span>
                        <span className="typecursor"></span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="platform-mockup" data-mockup="mobile">
                <div className="phone" id="phoneMock2">
                  <div className="bar"></div>
                  <div className="share-flow">
                    <div className="share-row">
                      <span className="wa-icon">🎙️</span>
                      <span>Áudio recebido no WhatsApp</span>
                      <span className="share-arrow">→</span>
                      <span className="ovy-chip">Ovy</span>
                    </div>
                    <div className="result-card" id="resultBubble2">
                      <div className="result-head">
                        <span className="chk-dot"></span>Transcrição pronta
                      </div>
                      <div className="result-text">
                        <span id="typedText2"></span>
                        <span className="typecursor"></span>
                      </div>
                      <div className="result-actions">
                        <div className="raction primary">Copiar texto</div>
                        <div className="raction">Abrir no Ovy</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="showcase section">
        <div className="wrap">
          <div data-reveal>
            <span className="eyebrow">O painel Ovy</span>
            <h2 style={{ marginTop: 12 }}>Tudo o que você transcreve, organizado</h2>
            <p className="sub">
              Além do WhatsApp Web, grave direto pelo navegador ou envie um arquivo — tudo fica
              no mesmo lugar.
            </p>
            <ul className="feature-list">
              <li>
                <span className="chk">✓</span> Histórico completo, pesquisável a qualquer hora
              </li>
              <li>
                <span className="chk">✓</span> Exportação em PDF e Word
              </li>
              <li>
                <span className="chk">✓</span> Versão fiel ou organizada do texto
              </li>
              <li>
                <span className="chk">✓</span> Sincroniza entre o computador e o celular, na
                mesma conta
              </li>
            </ul>
          </div>
          <div data-reveal style={{ transitionDelay: ".12s" }}>
            <div className="panel-mock" id="panelMock">
              <div className="top">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className="panel-row">
                <span>Pedido — cliente Marina</span>
                <span className="badge">Hoje, 14:02</span>
              </div>
              <div className="panel-row">
                <span>Endereço de entrega</span>
                <span className="badge">Hoje, 11:40</span>
              </div>
              <div className="panel-row">
                <span>Confirmação de pagamento</span>
                <span className="badge">Ontem</span>
              </div>
              <div className="panel-row">
                <span>Dúvida sobre prazo</span>
                <span className="badge">Ontem</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="usecases section" id="casos">
        <div className="wrap">
          <div data-reveal>
            <h2>Pra quem recebe áudio o dia todo</h2>
          </div>
          <div className="uc-grid" data-reveal-stagger>
            <div className="uc-card">
              <div className="emoji">🛍️</div>
              <h3>Atendimento e vendas</h3>
              <p>Pedido, endereço e forma de pagamento sem risco de ouvir errado.</p>
            </div>
            <div className="uc-card">
              <div className="emoji">🧾</div>
              <h3>Pequeno negócio</h3>
              <p>Responda clientes mais rápido, mesmo trabalhando no computador.</p>
            </div>
            <div className="uc-card">
              <div className="emoji">🙉</div>
              <h3>Uso pessoal</h3>
              <p>Aquele áudio de três minutos vira texto de dez segundos.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pricing section" id="precos">
        <div className="wrap">
          <div data-reveal>
            <h2>Comece de graça, cresça quando precisar</h2>
            <p className="sub">Sem fidelidade. Cancele quando quiser.</p>
          </div>
          <div className="plans" data-reveal-stagger>
            <div className="plan">
              <span className="tag">Grátis</span>
              <div className="price">R$ 0</div>
              <ul>
                <li>✓ {settings.freePlanMinutes} minutos de transcrição por mês</li>
                <li>✓ Extensão para WhatsApp Web</li>
                <li>✓ Histórico e editor de texto</li>
              </ul>
              <Link href="/entrar" className="btn btn-dark">
                Começar grátis
              </Link>
            </div>
            <div className="plan featured">
              <span className="tag">Pro</span>
              <div className="price">
                R$ {priceBRL(settings.proPlanPriceBrl)}
                <span>/mês</span>
              </div>
              <ul>
                <li>✓ {settings.proPlanMinutes} minutos por mês</li>
                <li>✓ Tudo do plano grátis</li>
                <li>✓ Exportar em PDF e Word</li>
                <li>✓ Suporte prioritário</li>
              </ul>
              <Link href="/entrar" className="btn btn-primary">
                Assinar Pro
              </Link>
            </div>
            <div className="plan">
              <span className="tag">Pacote avulso</span>
              <div className="price">
                A partir de
                <br />
                R$ {priceBRL(cheapestPack.priceBRL)}
              </div>
              <ul>
                <li>✓ Sem mensalidade</li>
                <li>✓ Minutos não expiram</li>
                <li>✓ Ideal pra uso esporádico</li>
              </ul>
              <Link href="/entrar" className="btn btn-dark">
                Ver pacotes
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="faq section" id="faq">
        <div className="wrap" style={{ maxWidth: 760 }}>
          <h2>Perguntas frequentes</h2>
          <div id="faqList">
            <div className="faq-item">
              <button className="faq-q" type="button">
                Funciona no WhatsApp Business também? <span className="plus">+</span>
              </button>
              <div className="faq-a">
                <p>Sim. A extensão funciona em qualquer conta usada no WhatsApp Web, pessoal ou Business.</p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q" type="button">
                Preciso instalar algo no celular? <span className="plus">+</span>
              </button>
              <div className="faq-a">
                <p>Não, pra usar no computador. A extensão roda no Chrome, junto com o WhatsApp Web que você já usa.</p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q" type="button">
                O áudio fica guardado em algum lugar? <span className="plus">+</span>
              </button>
              <div className="faq-a">
                <p>
                  Não. O áudio é processado para gerar o texto e descartado em seguida — só a
                  transcrição fica salva, e apenas se você optar por salvar.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <button className="faq-q" type="button">
                Posso cancelar quando quiser? <span className="plus">+</span>
              </button>
              <div className="faq-a">
                <p>Sim, a qualquer momento, sem multa.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="final">
        <div className="wrap" data-reveal>
          <h2>
            Chega de pausar o que você está fazendo
            <br />
            pra ouvir áudio.
          </h2>
          <p>Teste o Ovy gratuitamente agora, sem cartão de crédito.</p>
          <div className="ctas">
            <Link href="/entrar" className="btn btn-primary">
              Testar grátis
            </Link>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="wl-logo" style={{ color: "#fff" }}>
            O
            <span className="wave">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </span>
            vy
          </div>
          <div className="flinks">
            <Link href="/privacidade">Privacidade</Link>
            <Link href="/termos">Termos</Link>
            <a href="mailto:contato@ovyapp.com.br">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

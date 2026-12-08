"use client";

import { useEffect } from "react";

/**
 * Comportamento interativo da landing "Pare de ouvir áudio do WhatsApp":
 * reveal ao rolar, contadores animados, sequência de digitação dos mockups,
 * alternância computador/celular, paralaxe leve e acordeão do FAQ. Tudo
 * manipulando o DOM diretamente (como no protótipo original), rodando uma
 * vez após a montagem.
 */
export function WhatsappLandingScript() {
  useEffect(() => {
    const root = document.getElementById("wl-root");
    if (!root) return;
    root.classList.add("js");

    const cleanups: Array<() => void> = [];

    // header scroll state
    const header = document.getElementById("wlHeader");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    // scroll reveal
    try {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-visible");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
      );
      root.querySelectorAll("[data-reveal], [data-reveal-stagger]").forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } catch {
      root.querySelectorAll("[data-reveal], [data-reveal-stagger]").forEach((el) => el.classList.add("is-visible"));
    }

    // animated counters
    try {
      const counters = root.querySelectorAll<HTMLElement>(".counter");
      const cio = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            const target = parseInt(el.dataset.target || "0", 10);
            let start: number | null = null;
            const dur = 1100;
            function step(ts: number) {
              if (start === null) start = ts;
              const p = Math.min(1, (ts - start) / dur);
              el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
              if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
            cio.unobserve(el);
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach((c) => cio.observe(c));
      cleanups.push(() => cio.disconnect());
    } catch {
      root.querySelectorAll<HTMLElement>(".counter").forEach((c) => {
        c.textContent = c.dataset.target || "";
      });
    }

    // desktop mockup (browser) animated transcribe sequence
    const waBtn = document.getElementById("transcribeBtn");
    const waResultEl = document.getElementById("transcribeResult");
    const waTypedEl = document.getElementById("waTypedText");
    const waFullText = '"Oi! Ainda tem aquela bolsa azul no tamanho M? Pode me mandar o link do Pix?"';
    let waRunning = false;
    function waSequence() {
      if (waRunning || !waBtn || !waResultEl || !waTypedEl) return;
      waRunning = true;
      const label = waBtn.querySelector<HTMLElement>(".tb-label");
      waBtn.classList.remove("clicked");
      waResultEl.classList.remove("show");
      waTypedEl.textContent = "";
      if (label) label.textContent = "Transcrever";
      setTimeout(() => {
        waBtn.classList.add("clicked");
        if (label) label.textContent = "Transcrevendo…";
      }, 500);
      setTimeout(() => {
        if (label) label.textContent = "✓ Transcrito";
        waResultEl.classList.add("show");
        let i = 0;
        (function tick() {
          if (i <= waFullText.length) {
            waTypedEl.textContent = waFullText.slice(0, i);
            i++;
            setTimeout(tick, 22);
          } else {
            waRunning = false;
          }
        })();
      }, 1500);
    }
    try {
      const browserMock = document.getElementById("browserMock");
      const waIo = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && waSequence()),
        { threshold: 0.6 }
      );
      if (waBtn && browserMock) waIo.observe(browserMock);
      cleanups.push(() => waIo.disconnect());
    } catch {
      /* ignore */
    }

    // second mobile mockup (inside "como funciona") typed effect
    const typedEl2 = document.getElementById("typedText2");
    const fullText2 = '"Chega amanhã de manhã, combinado! Pode deixar com o porteiro."';
    let typing2 = false;
    function typeOnce2() {
      if (typing2 || !typedEl2) return;
      typing2 = true;
      typedEl2.textContent = "";
      let i = 0;
      (function tick() {
        if (i <= fullText2.length) {
          typedEl2.textContent = fullText2.slice(0, i);
          i++;
          setTimeout(tick, 22);
        } else {
          typing2 = false;
        }
      })();
    }
    try {
      const resultBubble2 = document.getElementById("resultBubble2");
      const tio2 = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && typeOnce2()),
        { threshold: 0.6 }
      );
      if (typedEl2 && resultBubble2) tio2.observe(resultBubble2);
      cleanups.push(() => tio2.disconnect());
    } catch {
      if (typedEl2) typedEl2.textContent = fullText2;
    }

    // platform toggle (computador / celular)
    const platformBtns = root.querySelectorAll<HTMLButtonElement>(".platform-btn");
    function onPlatformClick(this: HTMLButtonElement) {
      root!.querySelectorAll(".platform-btn").forEach((b) => b.classList.remove("active"));
      root!.querySelectorAll(".platform-panel").forEach((p) => p.classList.remove("active"));
      root!.querySelectorAll(".platform-mockup").forEach((m) => m.classList.remove("active"));
      this.classList.add("active");
      const platform = this.dataset.platform;
      root!.querySelector(`.platform-panel[data-panel="${platform}"]`)?.classList.add("active");
      const mockup = root!.querySelector(`.platform-mockup[data-mockup="${platform}"]`);
      if (mockup) {
        mockup.classList.add("active");
        if (platform === "desktop") waSequence();
        else typeOnce2();
      }
    }
    platformBtns.forEach((btn) => btn.addEventListener("click", onPlatformClick));
    cleanups.push(() => platformBtns.forEach((btn) => btn.removeEventListener("click", onPlatformClick)));

    // typed transcription effect (hero phone mock), loops when back in view
    const typedEl = document.getElementById("typedText");
    const fullText =
      '"Oi, pode confirmar o pedido pro endereço da Rua das Palmeiras, 240? Vou pagar no Pix."';
    let typing = false;
    function typeOnce() {
      if (typing || !typedEl) return;
      typing = true;
      typedEl.textContent = "";
      let i = 0;
      (function tick() {
        if (i <= fullText.length) {
          typedEl.textContent = fullText.slice(0, i);
          i++;
          setTimeout(tick, 22);
        } else {
          typing = false;
        }
      })();
    }
    try {
      const resultBubble = document.getElementById("resultBubble");
      const tio = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && typeOnce()),
        { threshold: 0.6 }
      );
      if (resultBubble) tio.observe(resultBubble);
      cleanups.push(() => tio.disconnect());
    } catch {
      if (typedEl) typedEl.textContent = fullText;
    }

    // gentle parallax on phone + panel mock
    const phone = document.getElementById("phoneMock");
    const panel = document.getElementById("panelMock");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) {
      const onParallax = () => {
        const y = window.scrollY;
        if (phone) phone.style.transform = `translateY(${Math.max(-14, Math.min(14, y * 0.02))}px)`;
        if (panel) {
          const r = panel.getBoundingClientRect();
          const vh = window.innerHeight;
          const progress = (vh - r.top) / (vh + r.height);
          panel.style.transform = `translateY(${(1 - Math.max(0, Math.min(1, progress))) * 18}px)`;
        }
      };
      window.addEventListener("scroll", onParallax, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onParallax));
    }

    // FAQ accordion
    const faqItems = root.querySelectorAll(".faq-item");
    const faqHandlers: Array<[Element, () => void]> = [];
    faqItems.forEach((item) => {
      const btn = item.querySelector(".faq-q");
      const panelA = item.querySelector<HTMLElement>(".faq-a");
      if (!btn || !panelA) return;
      const handler = () => {
        const open = item.classList.contains("open");
        root!.querySelectorAll(".faq-item.open").forEach((o) => {
          o.classList.remove("open");
          (o.querySelector(".faq-a") as HTMLElement).style.maxHeight = "";
        });
        if (!open) {
          item.classList.add("open");
          panelA.style.maxHeight = panelA.scrollHeight + "px";
        }
      };
      btn.addEventListener("click", handler);
      faqHandlers.push([btn, handler]);
    });
    cleanups.push(() => faqHandlers.forEach(([btn, handler]) => btn.removeEventListener("click", handler)));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}

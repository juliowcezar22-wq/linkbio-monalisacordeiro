/* =========================================================================
   CONFIG — FONTE ÚNICA DA VERDADE
   Edite apenas este objeto para trocar foto, links e textos.
   Não é preciso mexer no HTML nem no CSS.
   ========================================================================= */
const CONFIG = {
  nome: "Raísa Santos",
  subtitulo: "BIOMÉDICA ESTETA",

  // Foto profissional do topo (hero). Troque o arquivo/caminho aqui.
  // Deixe "" para exibir o placeholder.
  foto: "assets/images/DraRaisaMarrom.webp",
  fotoAlt: "Dra. Raísa Santos, Biomédica Esteta",

  // Logo no bloco do nome (creme, fundo transparente). Deixe "" para usar o texto.
  logoNome: "assets/images/LogoRaisa-cream.webp",
  logoNomeAlt: "Raísa Santos — Biomédica Esteta",

  // Logo/monograma no rodapé (creme, fundo transparente). Deixe "" para usar "RS".
  logoRodape: "assets/images/LogoFooter-cream.webp",
  logoRodapeAlt: "Dra. Raísa Santos — Biomédica Esteta",

  // Troque os links abaixo. Use o formato wa.me para WhatsApp.
  // Ícones disponíveis: agenda, estrela, local, instagram.
  // ATENÇÃO: número informado tem 8 dígitos após o DDD. Celular BR costuma ter 9
  // (com o "9" na frente). Confirmar se o certo é 5575 9 8227-8391 → 5575982278391.
  botoes: [
    { texto: "Agende sua avaliação",    icone: "agenda",    url: "https://wa.me/557582278391?text=Ol%C3%A1!%20Vim%20pela%20bio%20do%20seu%20Instagram%20e%20quero%20agendar%20minha%20avalia%C3%A7%C3%A3o." },
    { texto: "Procedimentos & valores", icone: "estrela",   url: "https://wa.me/557582278391?text=Ol%C3%A1!%20Vim%20pela%20bio%20do%20seu%20Instagram%20e%20quero%20saber%20sobre%20os%20procedimentos%20e%20valores." },
    { texto: "Localização da clínica",  icone: "local",     url: "https://maps.app.goo.gl/CYy24ex3T9zwJ6tQ7" },
    { texto: "Instagram",               icone: "instagram", url: "https://instagram.com/draraisasantos_" }
  ],

  // Imagem exibida logo abaixo da seção "Sobre mim" (fundo já transparente).
  // Deixe "" para ocultar.
  depoimento: "assets/images/Depoimento-Sorrindo.webp",
  depoimentoAlt: "Dra. Raísa Santos em atendimento e resultados de antes e depois",

  sobre: [
    "Sou Biomédica Esteta e dedico minha trajetória a realçar a beleza natural de cada mulher com técnica, segurança e um olhar atento ao que te faz única.",
    "Acredito que estética vai muito além da aparência: é sobre autoestima, autoconfiança e o prazer de se reconhecer no espelho.",
    "Aqui você encontra ciência, sensibilidade e personalidade em cada detalhe, sempre respeitando a sua essência."
  ],

  // CONFIRMAR COM A DRA. antes de publicar (placeholders abaixo).
  titulacoes: [
    "Graduada em Biomedicina",
    "Habilitada em Estética pelo CRBM",
    "Especialista em Estética Avançada",
    "Cursos de aperfeiçoamento na área",
    "Membro de sociedade da especialidade"
  ]
};

/* =========================================================================
   Ícones SVG inline (sem bibliotecas). Todos herdam a cor do texto.
   ========================================================================= */
const ICONS = {
  agenda: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16" rx="2.5"/><path d="M3 9h18M8 2.5v4M16 2.5v4"/><path d="M12 17.3c-1.6-1.1-3-2.2-3-3.7a1.7 1.7 0 0 1 3-1 1.7 1.7 0 0 1 3 1c0 1.5-1.4 2.6-3 3.7z" fill="currentColor" stroke="none"/></svg>`,

  estrela: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.6l1.9 4.7 5 .4-3.8 3.3 1.2 4.9L12 17.9 7.7 20.4l1.2-4.9L5.1 7.7l5-.4z"/><path d="M19 3.5l.6 1.5L21 5.6l-1.4.6L19 7.7l-.6-1.5L17 5.6l1.4-.6z"/></svg>`,

  local: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-6.5-5.4-6.5-10.2A6.5 6.5 0 0 1 12 4.3a6.5 6.5 0 0 1 6.5 6.5C18.5 15.6 12 21 12 21z"/><circle cx="12" cy="10.6" r="2.4"/></svg>`,

  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none"/></svg>`,

  selo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5.2"/><path d="M9.2 13.6L8 21l4-2 4 2-1.2-7.4"/><path d="M12 6.4l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2L9.1 8.5l2-.3z" fill="currentColor" stroke="none"/></svg>`
};

/* =========================================================================
   Renderização
   ========================================================================= */
(function render() {
  const $ = (sel) => document.querySelector(sel);
  const isExternal = (url) => /^https?:\/\//i.test(url);

  // Textos simples
  document.querySelectorAll("[data-nome]").forEach((el) => (el.textContent = CONFIG.nome));
  document.querySelectorAll("[data-subtitulo]").forEach((el) => (el.textContent = CONFIG.subtitulo));
  const assinatura = $("[data-assinatura]");
  if (assinatura) {
    assinatura.textContent = `DRA. ${CONFIG.nome.toUpperCase()} · ${CONFIG.subtitulo}`;
  }
  document.title = `Dra. ${CONFIG.nome} | ${CONFIG.subtitulo.charAt(0) + CONFIG.subtitulo.slice(1).toLowerCase()}`;

  // Bloco do nome — logo (se houver) substitui o texto
  const nomeBloco = $("[data-nome-bloco]");
  if (nomeBloco && CONFIG.logoNome) {
    const logo = new Image();
    logo.src = CONFIG.logoNome;
    logo.alt = CONFIG.logoNomeAlt || `${CONFIG.nome} — ${CONFIG.subtitulo}`;
    logo.className = "nome__logo";
    logo.decoding = "async";
    nomeBloco.innerHTML = "";
    nomeBloco.appendChild(logo);
  }

  // Rodapé — logo (se houver) substitui o monograma "RS"
  const rodapeLogo = $("[data-logo-rodape]");
  if (rodapeLogo) {
    if (CONFIG.logoRodape) {
      const rl = new Image();
      rl.src = CONFIG.logoRodape;
      rl.alt = CONFIG.logoRodapeAlt || `Monograma ${CONFIG.nome}`;
      rl.className = "rodape__logo";
      rl.loading = "lazy";
      rl.decoding = "async";
      rodapeLogo.innerHTML = "";
      rodapeLogo.appendChild(rl);
    } else {
      rodapeLogo.textContent = "RS";
    }
  }

  // Hero — imagem ou placeholder
  const hero = $("[data-hero]");
  if (hero) {
    if (CONFIG.foto) {
      const img = new Image();
      img.src = CONFIG.foto;
      img.alt = CONFIG.fotoAlt || `Foto de ${CONFIG.nome}`;
      img.decoding = "async";
      img.fetchPriority = "high";
      img.addEventListener("error", () => (hero.innerHTML = heroPlaceholder()));
      hero.appendChild(img);
    } else {
      hero.innerHTML = heroPlaceholder();
    }
  }

  // Botões
  const nav = $("[data-botoes]");
  if (nav) {
    nav.innerHTML = "";
    CONFIG.botoes.forEach((b) => {
      const a = document.createElement("a");
      a.className = "btn";
      a.href = b.url;
      if (isExternal(b.url)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      const icon = ICONS[b.icone] || ICONS.estrela;
      a.innerHTML =
        `<span class="btn__icon">${icon}</span><span class="btn__label">${b.texto}</span>`;
      nav.appendChild(a);
    });
  }

  // Sobre
  const sobre = $("[data-sobre]");
  if (sobre) {
    sobre.innerHTML = "";
    CONFIG.sobre.forEach((par) => {
      const p = document.createElement("p");
      p.textContent = par;
      sobre.appendChild(p);
    });
  }

  // Imagem de depoimento abaixo do Sobre
  const depSecao = $("[data-depoimento-secao]");
  const depImg = $("[data-depoimento]");
  if (depSecao && depImg) {
    if (CONFIG.depoimento) {
      depImg.src = CONFIG.depoimento;
      depImg.alt = CONFIG.depoimentoAlt || "";
      depImg.loading = "lazy";
      depImg.decoding = "async";
      depSecao.hidden = false;
    } else {
      depSecao.hidden = true;
    }
  }

  // Titulações
  const tit = $("[data-titulacoes]");
  if (tit) {
    tit.innerHTML = "";
    CONFIG.titulacoes.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="selo">${ICONS.selo}</span><span>${item}</span>`;
      tit.appendChild(li);
    });
  }

  function heroPlaceholder() {
    return (
      `<div class="hero__placeholder">` +
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
      `<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="12" cy="12" r="3.4"/><path d="M7 5l1.2-2h7.6L17 5"/></svg>` +
      `<span>Foto da Dra. Raísa<br>(defina CONFIG.foto)</span>` +
      `</div>`
    );
  }
})();

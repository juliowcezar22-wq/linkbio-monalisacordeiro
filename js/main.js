/* =========================================================================
   Entrada da página sempre no topo. O navegador restaura a posição de
   rolagem ao recarregar/voltar, o que fazia a página abrir no meio.
   ========================================================================= */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.addEventListener("load", () => window.scrollTo(0, 0));

/* =========================================================================
   CONFIG — FONTE ÚNICA DA VERDADE
   Edite apenas este objeto para trocar foto, links e textos.
   Não é preciso mexer no HTML nem no CSS.
   ========================================================================= */
const CONFIG = {
  nome: "Mona Lisa Cordeiro",
  subtitulo: "ESPECIALISTA EM DENTÍSTICA",
  tituloPagina: "Dra. Mona Lisa Cordeiro | Especialista em Dentística",

  // Foto profissional do topo (hero). Troque o arquivo/caminho aqui.
  // Deixe "" para exibir o placeholder.
  foto: "assets/images/monalisacordeiro.jpg",
  fotoAlt: "Dra. Mona Lisa Cordeiro, cirurgiã-dentista especialista em Dentística",

  // Logo no bloco do nome (substitui o texto do nome + subtítulo).
  // Deixe "" para voltar ao nome escrito em Playfair Display.
  logoNome: "assets/images/logo-escrita.png",
  logoNomeAlt: "",

  // Logo/monograma no rodapé. Deixe "" para usar o monograma de texto abaixo.
  logoRodape: "assets/images/monalisalogoescrita.png",
  monograma: "",
  logoRodapeAlt: "",

  // Troque os links abaixo. Use o formato wa.me para WhatsApp.
  // Ícones disponíveis: agenda, estrela, local, instagram, cursos.
  botoes: [
    { texto: "Agende sua avaliação", icone: "agenda", url: "https://wa.me/557581483156?text=Ol%C3%A1%21%20Vim%20pela%20bio%20do%20seu%20Instagram%20e%20quero%20agendar%20minha%20avalia%C3%A7%C3%A3o." },
    { texto: "Procedimentos", icone: "estrela", url: "procedimentos.html" },
    { texto: "Instagram", icone: "instagram", url: "https://instagram.com/dramonalisacordeiro" },
    { texto: "Cursos para dentistas", icone: "cursos", url: "https://instagram.com/monalisacordeirocursos" }
  ],

  // Carrossel infinito que sobrepõe o rodapé da imagem de "depoimento".
  // Ordem = ordem de exibição. Lista vazia ([]) esconde a seção inteira.
  // ATENÇÃO: são fotos de pacientes reais. A Resolução CFO-196/2019 permite
  // "antes e depois", mas exige autorização formal do paciente para cada
  // imagem. Só publique com os termos assinados em mãos.
  carrossel: [
    { src: "assets/carrossel/antesxdepois.jpg",      alt: "Antes e depois de tratamento estético realizado pela Dra. Mona Lisa Cordeiro" },
    { src: "assets/carrossel/julia.jpg",             alt: "Paciente sorrindo após finalização do tratamento" },
    { src: "assets/carrossel/antesxdepois2.jpg",     alt: "Antes e depois de tratamento estético realizado pela Dra. Mona Lisa Cordeiro" },
    { src: "assets/carrossel/antesxdepoisbelle.jpg", alt: "Antes e depois de tratamento estético realizado pela Dra. Mona Lisa Cordeiro" },
    { src: "assets/carrossel/antesxdepois3.jpg",     alt: "Antes e depois de tratamento estético realizado pela Dra. Mona Lisa Cordeiro" },
    { src: "assets/carrossel/antesxdepois4.jpg",     alt: "Antes e depois de tratamento estético realizado pela Dra. Mona Lisa Cordeiro" },
    { src: "assets/carrossel/antesxdepois5.jpg",     alt: "Antes e depois de tratamento estético realizado pela Dra. Mona Lisa Cordeiro" },
    { src: "assets/carrossel/antesxdepois6.jpg",     alt: "Antes e depois de tratamento estético realizado pela Dra. Mona Lisa Cordeiro" }
  ],

  // Segundos que cada foto leva para atravessar a tela. Menor = mais rápido.
  carrosselRitmo: 5,

  // Imagem exibida logo abaixo da seção "Sobre mim".
  // Vazio: a única foto disponível era de outra profissional. Assim que houver
  // uma foto de atendimento/antes e depois da Dra. Mona Lisa, aponte aqui.
  depoimento: "assets/images/Monalisa2.jpg",
  depoimentoAlt: "Dra. Mona Lisa Cordeiro em atendimento e resultados de antes e depois",

  sobre: [
    "Sou cirurgiã-dentista, Mestre e Doutora em Odontologia e Especialista em Dentística. Há mais de 13 anos dedico minha trajetória a transformar sorrisos com técnica, precisão e um olhar atento ao que te faz única.",
    "Acredito que um sorriso bonito é aquele que combina com o seu rosto e com a sua personalidade: natural, funcional e feito para durar.",
    "Aqui você encontra ciência, cuidado e estética em cada detalhe, do planejamento à finalização, sempre respeitando a sua essência."
  ],

  // Titulações confirmadas na bio oficial do Instagram (@dramonalisacordeiro).
  // CONFIRMAR com a Dra. o número do CRO antes de publicar.
  titulacoes: [
    "Mestre e Doutora em Odontologia",
    "Especialista em Dentística",
    "+13 anos transformando sorrisos",
    "Professora em cursos para dentistas"
  ]
};

/* =========================================================================
   Ícones — Phosphor Icons, peso Light (MIT). Embutidos inline: nenhuma
   biblioteca é carregada em runtime. https://phosphoricons.com
   Todos herdam a cor do texto via fill="currentColor".
   ========================================================================= */
const ICONS = {
  // calendar-check (Phosphor Light)
  agenda: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M208,34H182V24a6,6,0,0,0-12,0V34H86V24a6,6,0,0,0-12,0V34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM48,46H74V56a6,6,0,0,0,12,0V46h84V56a6,6,0,0,0,12,0V46h26a2,2,0,0,1,2,2V82H46V48A2,2,0,0,1,48,46ZM208,210H48a2,2,0,0,1-2-2V94H210V208A2,2,0,0,1,208,210Zm-39.76-86.24a6,6,0,0,1,0,8.48l-48,48a6,6,0,0,1-8.48,0l-24-24a6,6,0,0,1,8.48-8.48L116,167.51l43.76-43.75A6,6,0,0,1,168.24,123.76Z"/></svg>`,

  // sparkle (Phosphor Light)
  estrela: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M196.89,130.94,144.4,111.6,125.06,59.11a13.92,13.92,0,0,0-26.12,0L79.6,111.6,27.11,130.94a13.92,13.92,0,0,0,0,26.12L79.6,176.4l19.34,52.49a13.92,13.92,0,0,0,26.12,0L144.4,176.4l52.49-19.34a13.92,13.92,0,0,0,0-26.12Zm-4.15,14.86-55.08,20.3a6,6,0,0,0-3.56,3.56l-20.3,55.08a1.92,1.92,0,0,1-3.6,0L89.9,169.66a6,6,0,0,0-3.56-3.56L31.26,145.8a1.92,1.92,0,0,1,0-3.6l55.08-20.3a6,6,0,0,0,3.56-3.56l20.3-55.08a1.92,1.92,0,0,1,3.6,0l20.3,55.08a6,6,0,0,0,3.56,3.56l55.08,20.3a1.92,1.92,0,0,1,0,3.6ZM146,40a6,6,0,0,1,6-6h18V16a6,6,0,0,1,12,0V34h18a6,6,0,0,1,0,12H182V64a6,6,0,0,1-12,0V46H152A6,6,0,0,1,146,40ZM246,88a6,6,0,0,1-6,6H230v10a6,6,0,0,1-12,0V94H208a6,6,0,0,1,0-12h10V72a6,6,0,0,1,12,0V82h10A6,6,0,0,1,246,88Z"/></svg>`,

  // map-pin (Phosphor Light)
  local: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M128,66a38,38,0,1,0,38,38A38,38,0,0,0,128,66Zm0,64a26,26,0,1,1,26-26A26,26,0,0,1,128,130Zm0-112a86.1,86.1,0,0,0-86,86c0,30.91,14.34,63.74,41.47,94.94a252.32,252.32,0,0,0,41.09,38,6,6,0,0,0,6.88,0,252.32,252.32,0,0,0,41.09-38c27.13-31.2,41.47-64,41.47-94.94A86.1,86.1,0,0,0,128,18Zm0,206.51C113,212.93,54,163.62,54,104a74,74,0,0,1,148,0C202,163.62,143,212.93,128,224.51Z"/></svg>`,

  // instagram-logo (Phosphor Light)
  instagram: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M128,82a46,46,0,1,0,46,46A46.06,46.06,0,0,0,128,82Zm0,80a34,34,0,1,1,34-34A34,34,0,0,1,128,162ZM176,26H80A54.06,54.06,0,0,0,26,80v96a54.06,54.06,0,0,0,54,54h96a54.06,54.06,0,0,0,54-54V80A54.06,54.06,0,0,0,176,26Zm42,150a42,42,0,0,1-42,42H80a42,42,0,0,1-42-42V80A42,42,0,0,1,80,38h96a42,42,0,0,1,42,42ZM190,76a10,10,0,1,1-10-10A10,10,0,0,1,190,76Z"/></svg>`,

  // graduation-cap (Phosphor Light)
  cursos: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M250.82,90.71l-120-64a5.94,5.94,0,0,0-5.64,0l-120,64a6,6,0,0,0,0,10.58L34,116.67v49.62a14,14,0,0,0,3.55,9.32C50.42,189.94,79.29,214,128,214a127.21,127.21,0,0,0,50-9.73V240a6,6,0,0,0,12,0V198.35a113.18,113.18,0,0,0,28.45-22.75,13.91,13.91,0,0,0,3.55-9.31V116.67l28.82-15.38a6,6,0,0,0,0-10.58ZM128,202c-44,0-70-21.56-81.52-34.41a2,2,0,0,1-.48-1.3V123.07l79.18,42.22a6,6,0,0,0,5.64,0L178,140.13v51C165,197.35,148.45,202,128,202Zm82-35.71a2,2,0,0,1-.48,1.3A100.25,100.25,0,0,1,190,184.3V133.73l20-10.66Zm-22.15-45a6.27,6.27,0,0,0-1-.71l-56-29.86a6,6,0,0,0-5.64,10.58L175.25,128,128,153.2,20.75,96,128,38.8,235.25,96Z"/></svg>`,

  // seal-check (Phosphor Light)
  selo: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224.42,104.2c-3.9-4.07-7.93-8.27-9.55-12.18-1.5-3.63-1.58-9-1.67-14.68-.14-9.38-.3-20-7.42-27.12S188,42.94,178.66,42.8c-5.68-.09-11-.17-14.68-1.67-3.91-1.62-8.11-5.65-12.18-9.55C145.16,25.22,137.64,18,128,18s-17.16,7.22-23.8,13.58c-4.07,3.9-8.27,7.93-12.18,9.55-3.63,1.5-9,1.58-14.68,1.67-9.38.14-20,.3-27.12,7.42S42.94,68,42.8,77.34c-.09,5.68-.17,11-1.67,14.68-1.62,3.91-5.65,8.11-9.55,12.18C25.22,110.84,18,118.36,18,128s7.22,17.16,13.58,23.8c3.9,4.07,7.93,8.27,9.55,12.18,1.5,3.63,1.58,9,1.67,14.68.14,9.38.3,20,7.42,27.12S68,213.06,77.34,213.2c5.68.09,11,.17,14.68,1.67,3.91,1.62,8.11,5.65,12.18,9.55C110.84,230.78,118.36,238,128,238s17.16-7.22,23.8-13.58c4.07-3.9,8.27-7.93,12.18-9.55,3.63-1.5,9-1.58,14.68-1.67,9.38-.14,20-.3,27.12-7.42s7.28-17.74,7.42-27.12c.09-5.68.17-11,1.67-14.68,1.62-3.91,5.65-8.11,9.55-12.18C230.78,145.16,238,137.64,238,128S230.78,110.84,224.42,104.2Zm-8.66,39.3c-4.67,4.86-9.5,9.9-12,15.9-2.38,5.74-2.48,12.52-2.58,19.08-.11,7.44-.23,15.14-3.9,18.82s-11.38,3.79-18.82,3.9c-6.56.1-13.34.2-19.08,2.58-6,2.48-11,7.31-15.91,12-5.25,5-10.68,10.24-15.49,10.24s-10.24-5.21-15.5-10.24c-4.86-4.67-9.9-9.5-15.9-12-5.74-2.38-12.52-2.48-19.08-2.58-7.44-.11-15.14-.23-18.82-3.9s-3.79-11.38-3.9-18.82c-.1-6.56-.2-13.34-2.58-19.08-2.48-6-7.31-11-12-15.91C35.21,138.24,30,132.81,30,128s5.21-10.24,10.24-15.5c4.67-4.86,9.5-9.9,12-15.9,2.38-5.74,2.48-12.52,2.58-19.08.11-7.44.23-15.14,3.9-18.82s11.38-3.79,18.82-3.9c6.56-.1,13.34-.2,19.08-2.58,6-2.48,11-7.31,15.91-12C117.76,35.21,123.19,30,128,30s10.24,5.21,15.5,10.24c4.86,4.67,9.9,9.5,15.9,12,5.74,2.38,12.52,2.48,19.08,2.58,7.44.11,15.14.23,18.82,3.9s3.79,11.38,3.9,18.82c.1,6.56.2,13.34,2.58,19.08,2.48,6,7.31,11,12,15.91,5,5.25,10.24,10.68,10.24,15.49S220.79,138.24,215.76,143.5ZM172.24,99.76a6,6,0,0,1,0,8.48l-56,56a6,6,0,0,1-8.48,0l-24-24a6,6,0,0,1,8.48-8.48L112,151.51l51.76-51.75A6,6,0,0,1,172.24,99.76Z"/></svg>`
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
  document.title = CONFIG.tituloPagina || `Dra. ${CONFIG.nome} | ${CONFIG.subtitulo}`;

  // Bloco do nome — logo (se houver) substitui o texto
  const nomeBloco = $("[data-nome-bloco]");
  if (nomeBloco && CONFIG.logoNome) {
    const logo = new Image();
    logo.src = CONFIG.logoNome;
    logo.alt = CONFIG.logoNomeAlt || `${CONFIG.nome}, ${CONFIG.subtitulo}`;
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
      rodapeLogo.textContent = CONFIG.monograma || "";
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

  // Carrossel infinito — a lista é duplicada para o loop do CSS fechar sem emenda
  const carSecao = $("[data-carrossel-secao]");
  const carTrack = $("[data-carrossel]");
  if (carSecao && carTrack) {
    const fotos = CONFIG.carrossel || [];
    if (fotos.length) {
      const criaItem = (foto, ehCopia) => {
        const li = document.createElement("li");
        li.className = "carrossel__item";
        // a 2ª volta é só visual: fica fora da árvore de acessibilidade
        if (ehCopia) li.setAttribute("aria-hidden", "true");
        const img = new Image();
        img.src = foto.src;
        img.alt = ehCopia ? "" : foto.alt || "";
        img.loading = "lazy";
        img.decoding = "async";
        li.appendChild(img);
        return li;
      };
      carTrack.innerHTML = "";
      fotos.forEach((f) => carTrack.appendChild(criaItem(f, false)));
      fotos.forEach((f) => carTrack.appendChild(criaItem(f, true)));
      // duração proporcional à quantidade: o ritmo não muda ao add/remover fotos
      const ritmo = CONFIG.carrosselRitmo || 5;
      carTrack.style.setProperty("--carrossel-duracao", `${fotos.length * ritmo}s`);
      // a sobreposição só faz sentido se houver a imagem logo acima
      carSecao.classList.toggle("carrossel--sobreposto", Boolean(CONFIG.depoimento));
      carSecao.hidden = false;
    } else {
      carSecao.hidden = true;
    }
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
      `<span>Foto da Dra. ${CONFIG.nome}<br>(defina CONFIG.foto)</span>` +
      `</div>`
    );
  }
})();

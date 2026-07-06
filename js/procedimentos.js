/* =========================================================================
   FONTE ÚNICA DA VERDADE — página de Procedimentos
   Edite apenas WHATSAPP e o objeto PROCEDIMENTOS abaixo.
   Nenhum preço é exibido (decisão de marca).
   ========================================================================= */

// Número de destino de TODAS as conversas desta página (formato wa.me).
// ATENÇÃO: confirmar o número — o atual tem 8 dígitos após o DDD; celular BR
// costuma ter 9 (com o "9" na frente) → provável 5575982278391.
const WHATSAPP = "https://wa.me/557582278391";

const PROCEDIMENTOS = {
  intro:
    "Cada procedimento é pensado para realçar a sua beleza natural com técnica, segurança e um olhar atento ao que te faz única. Escolha abaixo e agende sua consulta — o plano ideal é sempre definido pessoalmente, respeitando a sua essência.",

  // icone: uma das chaves de ICONS (rosto, brilho, seringa, gota, colageno, firmeza, corpo, skincare)
  grupos: [
    {
      categoria: "Rosto & Harmonização",
      itens: [
        { nome: "Harmonização facial", icone: "rosto",
          descricao: "Equilíbrio e proporção dos seus traços, de forma natural e personalizada para o seu rosto." },
        { nome: "Toxina botulínica", icone: "seringa",
          descricao: "Suaviza linhas de expressão e previne rugas, preservando a naturalidade dos seus movimentos." },
        { nome: "Preenchimento com ácido hialurônico", icone: "gota",
          descricao: "Restaura volumes, contornos e hidratação em pontos estratégicos do rosto." }
      ]
    },
    {
      categoria: "Colágeno & Firmeza",
      itens: [
        { nome: "Bioestimulador de colágeno", icone: "colageno",
          descricao: "Estimula a produção natural de colágeno, devolvendo firmeza e viço à pele ao longo do tempo." },
        { nome: "Fios de sustentação", icone: "firmeza",
          descricao: "Efeito lifting que redefine o contorno e promove sustentação de forma discreta." }
      ]
    },
    {
      categoria: "Pele & Corpo",
      itens: [
        { nome: "Skinbooster & revitalização", icone: "brilho",
          descricao: "Hidratação profunda que devolve brilho, textura macia e aquele aspecto saudável à pele." },
        { nome: "Limpeza de pele profunda", icone: "skincare",
          descricao: "Higienização, renovação e cuidado para uma pele limpa, equilibrada e luminosa." },
        { nome: "Procedimentos corporais", icone: "corpo",
          descricao: "Protocolos para firmeza, contorno e cuidado da pele do corpo, alinhados ao seu objetivo." }
      ]
    }
  ],

  // Mensagem do CTA final (dúvidas gerais).
  mensagemDuvidas: "Oi Dra. Raísa! Gostaria de tirar minhas dúvidas e agendar uma consulta."
};

/* =========================================================================
   Ícones SVG inline (mesmo sistema da home). Herdam a cor do texto.
   ========================================================================= */
const ICONS = {
  rosto: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01M15.5 10h.01"/><path d="M8.8 14.5c1.6 1.4 4.8 1.4 6.4 0"/></svg>`,

  brilho: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.4l1.7 4.9 4.9 1.7-4.9 1.7L12 15.6l-1.7-4.9L5.4 9l4.9-1.7z"/><path d="M18.5 14.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/></svg>`,

  seringa: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 3l3.5 3.5"/><path d="M19.7 5.2L9 15.9"/><path d="M15.8 6.7l1.5 1.5"/><path d="M13.3 9.2l1.5 1.5"/><path d="M10.8 11.7l1.5 1.5"/><path d="M9 15.9l-3.4 3.4"/><path d="M5.6 19.3L4 20.9"/></svg>`,

  gota: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2c3.2 4.1 5.6 6.8 5.6 9.9a5.6 5.6 0 0 1-11.2 0C6.4 10 8.8 7.3 12 3.2z"/></svg>`,

  colageno: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.2l7.6 4.4v8.8L12 20.8 4.4 16.4V7.6z"/><circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none"/></svg>`,

  firmeza: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12"/><path d="M12 20V8.5"/><path d="M7.5 13l4.5-4.5 4.5 4.5"/></svg>`,

  corpo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="4.6" r="2.2"/><path d="M12 7v7.5"/><path d="M6.8 10.2L12 9l5.2 1.2"/><path d="M8.8 20.5L12 14.5l3.2 6"/></svg>`,

  skincare: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="9" width="10" height="12" rx="2.2"/><path d="M10 9V6.6A1.6 1.6 0 0 1 11.6 5h.8A1.6 1.6 0 0 1 14 6.6V9"/><path d="M10.8 3h2.4"/><path d="M9.5 13h5"/></svg>`,

  whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2zm0 1.9a8.1 8.1 0 0 1 6.9 12.4l-.2.3.8 2.9-3-.8-.3.2A8.1 8.1 0 1 1 12 3.9zm-3 4c-.2 0-.5.1-.7.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.2.2 2 3.1 4.9 4.2 2.4 1 2.9.8 3.4.8.5-.1 1.6-.7 1.9-1.4.2-.7.2-1.2.1-1.4l-.6-.3-1.8-.9c-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.5-.6-2.4-1.5-.7-.6-1.2-1.4-1.3-1.7-.1-.2 0-.3.1-.5l.4-.5.3-.5v-.5l-.8-2c-.2-.5-.4-.4-.6-.4z"/></svg>`
};

/* =========================================================================
   Renderização
   ========================================================================= */
(function render() {
  const $ = (sel) => document.querySelector(sel);
  const waLink = (msg) => `${WHATSAPP}?text=${encodeURIComponent(msg)}`;

  // Intro
  const intro = $("[data-intro]");
  if (intro) intro.textContent = PROCEDIMENTOS.intro;

  // Grupos + cards
  const wrap = $("[data-grupos]");
  if (wrap) {
    wrap.innerHTML = "";
    PROCEDIMENTOS.grupos.forEach((grupo) => {
      const sec = document.createElement("section");
      sec.className = "proc-grupo";

      const h2 = document.createElement("h2");
      h2.className = "proc-categoria";
      h2.textContent = grupo.categoria;
      sec.appendChild(h2);

      grupo.itens.forEach((item) => {
        const art = document.createElement("article");
        art.className = "proc-card";

        const iconSpan = document.createElement("span");
        iconSpan.className = "proc-card__icon";
        iconSpan.setAttribute("aria-hidden", "true");
        iconSpan.innerHTML = ICONS[item.icone] || ICONS.brilho;

        const body = document.createElement("div");
        body.className = "proc-card__body";

        const h3 = document.createElement("h3");
        h3.className = "proc-card__nome";
        h3.textContent = item.nome;

        const p = document.createElement("p");
        p.className = "proc-card__desc";
        p.textContent = item.descricao;

        const cta = document.createElement("a");
        cta.className = "cta-wpp";
        cta.href = waLink(
          `Oi Dra. Raísa! Tenho interesse em ${item.nome} e gostaria de agendar uma consulta.`
        );
        cta.target = "_blank";
        cta.rel = "noopener noreferrer";
        cta.innerHTML = `${ICONS.whatsapp}<span>Agendar minha consulta</span>`;

        body.append(h3, p, cta);
        art.append(iconSpan, body);
        sec.appendChild(art);
      });

      wrap.appendChild(sec);
    });
  }

  // CTA final (dúvidas gerais)
  const finalCta = $("[data-cta-final]");
  if (finalCta) finalCta.href = waLink(PROCEDIMENTOS.mensagemDuvidas);
})();

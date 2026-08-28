/* =========================================================================
   Entrada da página sempre no topo. O navegador restaura a posição de
   rolagem ao recarregar/voltar, o que fazia a página abrir no meio.
   ========================================================================= */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
window.addEventListener("load", () => window.scrollTo(0, 0));

/* =========================================================================
   FONTE ÚNICA DA VERDADE — página de Procedimentos
   Edite apenas WHATSAPP e o objeto PROCEDIMENTOS abaixo.
   Nenhum preço é exibido (decisão de marca).
   ========================================================================= */

// WhatsApp de atendimento da clínica.
const WHATSAPP = "https://wa.me/557581483156";

// Lista montada a partir dos destaques do Instagram @dramonalisacordeiro
// (cerâmica, lentes, resina, cirurgia) e da especialidade dela, Dentística.
// CONFIRMAR com a Dra. antes de publicar: nomes, escopo e o que ela não faz.
const PROCEDIMENTOS = {
  intro:
    "Cada tratamento é planejado para o seu rosto, a sua mordida e a sua rotina, com técnica, materiais de qualidade e um resultado que parece natural. Escolha abaixo e agende sua avaliação: o plano ideal é sempre definido pessoalmente.",

  // icone: uma das chaves de ICONS (dente, lente, clareamento, resina,
  // coroa, cirurgia, sorriso, protese)
  grupos: [
    {
      categoria: "Estética do Sorriso e da Face",
      itens: [
        { nome: "Lentes de contato dental", icone: "lente",
          descricao: "Laminados ultrafinos em cerâmica que corrigem forma, cor e alinhamento com aparência natural." },
        { nome: "Facetas em resina", icone: "resina",
          descricao: "Reconstrução estética em resina composta, feita na própria consulta e com desgaste mínimo." },
        { nome: "Clareamento dental", icone: "clareamento",
          descricao: "Protocolo seguro para devolver o brilho natural dos dentes, com acompanhamento profissional." },
        { nome: "Harmonização orofacial", icone: "harmonizacao",
          descricao: "Procedimentos para equilibrar as proporções da face, sempre em harmonia com o seu sorriso." }
      ]
    },
    {
      categoria: "Dentística Restauradora",
      itens: [
        { nome: "Restaurações em resina", icone: "dente",
          descricao: "Devolvem função, forma e estética ao dente, com cor trabalhada para desaparecer no sorriso." },
        { nome: "Reanatomização dental", icone: "sorriso",
          descricao: "Reequilibra o formato e a proporção dos dentes, harmonizando o conjunto do sorriso." }
      ]
    },
    {
      categoria: "Reabilitação & Cirurgia",
      itens: [
        { nome: "Implante dentário", icone: "implante",
          descricao: "Reposição da raiz do dente com pino de titânio, base para a coroa que devolve função e estética." },
        { nome: "Coroas e próteses em cerâmica", icone: "coroa",
          descricao: "Reabilitação de dentes comprometidos com cerâmica de alta resistência e estética." },
        { nome: "Cirurgia gengival", icone: "cirurgia",
          descricao: "Ajuste do contorno da gengiva para equilibrar a proporção entre gengiva e dentes." }
      ]
    },
    {
      categoria: "Odontopediatria",
      itens: [
        { nome: "Atendimento odontopediátrico", icone: "odontopediatria",
          descricao: "Cuidado odontológico para crianças, com acolhimento e foco na prevenção desde os primeiros dentes." }
      ]
    }
  ],

  // Mensagem do CTA final (dúvidas gerais).
  mensagemDuvidas: "Oi Dra. Mona Lisa! Gostaria de tirar minhas dúvidas e agendar uma avaliação."
};

/* =========================================================================
   Ícones — Phosphor Icons, peso Light (MIT). Embutidos inline: nenhuma
   biblioteca é carregada em runtime. https://phosphoricons.com
   Todos herdam a cor do texto via fill="currentColor".
   ========================================================================= */
const ICONS = {
  // tooth (Phosphor Light)
  dente: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M170.23,69.57,144.16,80l26.07,10.43a6,6,0,1,1-4.46,11.14L128,86.46,90.23,101.57a6,6,0,0,1-7.8-3.35,6,6,0,0,1,3.34-7.79L111.84,80,85.77,69.57a6,6,0,0,1,4.46-11.14L128,73.53l37.77-15.1a6,6,0,1,1,4.46,11.14ZM222,79.75c0,42.45-7.91,74.9-14.59,94.64-8.59,25.41-20.22,44.74-31.91,53a13.7,13.7,0,0,1-13.94,1.23,14.1,14.1,0,0,1-8-11.69c-1.13-15.33-5.87-51-25.52-51s-24.39,35.64-25.52,51a14.1,14.1,0,0,1-14,13,13.69,13.69,0,0,1-8-2.58c-11.69-8.29-23.32-27.62-31.91-53C41.91,154.65,34,122.2,34,79.75A54,54,0,0,1,88,26h80A54,54,0,0,1,222,79.75Zm-12,0A42,42,0,0,0,168,38H88A42,42,0,0,0,46,79.76c-.07,73.93,24.69,126,41.44,137.88a1.77,1.77,0,0,0,1.88.15,2,2,0,0,0,1.19-1.71C93.46,176,106.77,154,128,154s34.54,22,37.49,62.09a2,2,0,0,0,1.19,1.71,1.77,1.77,0,0,0,1.88-.15C185.31,205.74,210.07,153.69,210,79.76Z"/></svg>`,

  // diamond (Phosphor Light)
  lente: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M233.92,118.14,137.86,22.08a14,14,0,0,0-19.72,0L22.08,118.14a14,14,0,0,0,0,19.72l96.06,96.06h0a14,14,0,0,0,19.72,0l96-96.06a13.94,13.94,0,0,0,0-19.72Zm-8.49,11.24-96.05,96.06a2,2,0,0,1-2.76,0L30.57,129.38a2,2,0,0,1,0-2.76l96.05-96.06a2,2,0,0,1,2.76,0l96.05,96.06a2,2,0,0,1,0,2.76Z"/></svg>`,

  // sparkle (Phosphor Light)
  clareamento: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M196.89,130.94,144.4,111.6,125.06,59.11a13.92,13.92,0,0,0-26.12,0L79.6,111.6,27.11,130.94a13.92,13.92,0,0,0,0,26.12L79.6,176.4l19.34,52.49a13.92,13.92,0,0,0,26.12,0L144.4,176.4l52.49-19.34a13.92,13.92,0,0,0,0-26.12Zm-4.15,14.86-55.08,20.3a6,6,0,0,0-3.56,3.56l-20.3,55.08a1.92,1.92,0,0,1-3.6,0L89.9,169.66a6,6,0,0,0-3.56-3.56L31.26,145.8a1.92,1.92,0,0,1,0-3.6l55.08-20.3a6,6,0,0,0,3.56-3.56l20.3-55.08a1.92,1.92,0,0,1,3.6,0l20.3,55.08a6,6,0,0,0,3.56,3.56l55.08,20.3a1.92,1.92,0,0,1,0,3.6ZM146,40a6,6,0,0,1,6-6h18V16a6,6,0,0,1,12,0V34h18a6,6,0,0,1,0,12H182V64a6,6,0,0,1-12,0V46H152A6,6,0,0,1,146,40ZM246,88a6,6,0,0,1-6,6H230v10a6,6,0,0,1-12,0V94H208a6,6,0,0,1,0-12h10V72a6,6,0,0,1,12,0V82h10A6,6,0,0,1,246,88Z"/></svg>`,

  // stack (Phosphor Light)
  resina: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M229.18,173a6,6,0,0,1-2.16,8.2l-96,56a6,6,0,0,1-6,0l-96-56a6,6,0,0,1,6-10.36l93,54.23,93-54.23A6,6,0,0,1,229.18,173ZM221,122.82l-93,54.23L35,122.82a6,6,0,0,0-6,10.36l96,56a6,6,0,0,0,6,0l96-56a6,6,0,0,0-6-10.36ZM26,80a6,6,0,0,1,3-5.18l96-56a6,6,0,0,1,6,0l96,56a6,6,0,0,1,0,10.36l-96,56a6,6,0,0,1-6,0l-96-56A6,6,0,0,1,26,80Zm17.91,0L128,129.05,212.09,80,128,31Z"/></svg>`,

  // crown (Phosphor Light)
  coroa: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M246,80a26,26,0,1,0-46.6,15.84l-29.83,36.72-26-59.76a26,26,0,1,0-31.16,0l-26,59.76L56.6,95.84a26,26,0,1,0-22.36,10.09L49,194.3A14,14,0,0,0,62.78,206H193.22A14,14,0,0,0,207,194.3l14.73-88.37A26,26,0,0,0,246,80ZM128,38a14,14,0,1,1-14,14A14,14,0,0,1,128,38ZM22,80A14,14,0,1,1,36,94,14,14,0,0,1,22,80ZM195.2,192.33a2,2,0,0,1-2,1.67H62.78a2,2,0,0,1-2-1.67L46.08,104l1.22-.55,36,44.36A6,6,0,0,0,88,150a5.52,5.52,0,0,0,.81-.06,6,6,0,0,0,4.69-3.55l29.92-68.8a25.79,25.79,0,0,0,9.16,0l29.92,68.8a6,6,0,0,0,4.69,3.55,5.52,5.52,0,0,0,.81.06,6,6,0,0,0,4.66-2.22l36-44.36,1.22.55ZM220,94a14,14,0,1,1,14-14A14,14,0,0,1,220,94Z"/></svg>`,

  // pen-nib (Phosphor Light)
  cirurgia: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M246,92.68a13.94,13.94,0,0,0-4.1-9.9L173.21,14.1a14,14,0,0,0-19.8,0L124.68,42.83,66.22,64.76a14,14,0,0,0-8.9,10.8L34.08,215A6,6,0,0,0,40,222a6.61,6.61,0,0,0,1-.08l139.44-23.24a14,14,0,0,0,10.81-8.9l21.92-58.46,28.74-28.74A13.92,13.92,0,0,0,246,92.68Zm-66,92.89a2,2,0,0,1-1.54,1.27L57.49,207l52.87-52.88a26,26,0,1,0-8.48-8.48L49,198.53l20.17-121A2,2,0,0,1,70.43,76l56.06-21L201,129.51ZM110,132a14,14,0,1,1,14,14A14,14,0,0,1,110,132ZM233.41,94.1,208,119.51,136.48,48,161.9,22.58a2,2,0,0,1,2.83,0l68.68,68.69a2,2,0,0,1,0,2.83Z"/></svg>`,

  // smiley (Phosphor Light)
  sorriso: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M173.19,155c-9.92,17.16-26.39,27-45.19,27s-35.27-9.84-45.19-27a6,6,0,0,1,10.38-6c7.84,13.54,20.2,21,34.81,21s27-7.46,34.81-21a6,6,0,1,1,10.38,6ZM230,128A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90,90,0,1,0-90,90A90.1,90.1,0,0,0,218,128ZM92,118a10,10,0,1,0-10-10A10,10,0,0,0,92,118Zm72-20a10,10,0,1,0,10,10A10,10,0,0,0,164,98Z"/></svg>`,

  // tooth (Phosphor Light)
  protese: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M170.23,69.57,144.16,80l26.07,10.43a6,6,0,1,1-4.46,11.14L128,86.46,90.23,101.57a6,6,0,0,1-7.8-3.35,6,6,0,0,1,3.34-7.79L111.84,80,85.77,69.57a6,6,0,0,1,4.46-11.14L128,73.53l37.77-15.1a6,6,0,1,1,4.46,11.14ZM222,79.75c0,42.45-7.91,74.9-14.59,94.64-8.59,25.41-20.22,44.74-31.91,53a13.7,13.7,0,0,1-13.94,1.23,14.1,14.1,0,0,1-8-11.69c-1.13-15.33-5.87-51-25.52-51s-24.39,35.64-25.52,51a14.1,14.1,0,0,1-14,13,13.69,13.69,0,0,1-8-2.58c-11.69-8.29-23.32-27.62-31.91-53C41.91,154.65,34,122.2,34,79.75A54,54,0,0,1,88,26h80A54,54,0,0,1,222,79.75Zm-12,0A42,42,0,0,0,168,38H88A42,42,0,0,0,46,79.76c-.07,73.93,24.69,126,41.44,137.88a1.77,1.77,0,0,0,1.88.15,2,2,0,0,0,1.19-1.71C93.46,176,106.77,154,128,154s34.54,22,37.49,62.09a2,2,0,0,0,1.19,1.71,1.77,1.77,0,0,0,1.88-.15C185.31,205.74,210.07,153.69,210,79.76Z"/></svg>`,

  // nut (Phosphor Light)
  implante: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M128,82a46,46,0,1,0,46,46A46.06,46.06,0,0,0,128,82Zm0,80a34,34,0,1,1,34-34A34,34,0,0,1,128,162Zm94.72-94.09-88-48.18a13.9,13.9,0,0,0-13.44,0l-88,48.18A14,14,0,0,0,26,80.18v95.64a14,14,0,0,0,7.28,12.27l88,48.18a13.92,13.92,0,0,0,13.44,0l88-48.18A14,14,0,0,0,230,175.82V80.18A14,14,0,0,0,222.72,67.91ZM218,175.82a2,2,0,0,1-1,1.75l-88,48.18a2,2,0,0,1-1.92,0L39,177.57a2,2,0,0,1-1-1.75V80.18a2,2,0,0,1,1-1.75l88-48.18a2,2,0,0,1,1.92,0l88,48.18a2,2,0,0,1,1,1.75Z"/></svg>`,

  // user-focus (Phosphor Light)
  harmonizacao: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M222,40V76a6,6,0,0,1-12,0V46H180a6,6,0,0,1,0-12h36A6,6,0,0,1,222,40Zm-6,134a6,6,0,0,0-6,6v30H180a6,6,0,0,0,0,12h36a6,6,0,0,0,6-6V180A6,6,0,0,0,216,174ZM76,210H46V180a6,6,0,0,0-12,0v36a6,6,0,0,0,6,6H76a6,6,0,0,0,0-12ZM40,82a6,6,0,0,0,6-6V46H76a6,6,0,0,0,0-12H40a6,6,0,0,0-6,6V76A6,6,0,0,0,40,82Zm136,92a6,6,0,0,1-4.8-2.4,54,54,0,0,0-86.4,0,6,6,0,1,1-9.6-7.2,65.65,65.65,0,0,1,29.69-22.26,38,38,0,1,1,46.22,0A65.65,65.65,0,0,1,180.8,164.4,6,6,0,0,1,176,174Zm-48-36a26,26,0,1,0-26-26A26,26,0,0,0,128,138Z"/></svg>`,

  // baby (Phosphor Light)
  odontopediatria: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M92,138a10,10,0,1,1,10-10A10,10,0,0,1,92,138Zm72-20a10,10,0,1,0,10,10A10,10,0,0,0,164,118Zm-11.2,44.92a47,47,0,0,1-49.6,0,6,6,0,0,0-6.4,10.16,59,59,0,0,0,62.4,0,6,6,0,1,0-6.4-10.16ZM230,128A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90.11,90.11,0,0,0-87.07-89.95C118.3,55.23,118,71.85,118,72a10,10,0,0,0,20,0,6,6,0,0,1,12,0,22,22,0,0,1-44,0c0-.75.15-15.82,10.14-33.22A90,90,0,1,0,218,128Z"/></svg>`,

  // whatsapp-logo (Phosphor Light)
  whatsapp: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M186.68,146.63l-32-16a6,6,0,0,0-6,.38L133,141.46A42.49,42.49,0,0,1,114.54,123L125,107.33a6,6,0,0,0,.38-6l-16-32A6,6,0,0,0,104,66a38,38,0,0,0-38,38,86.1,86.1,0,0,0,86,86,38,38,0,0,0,38-38A6,6,0,0,0,186.68,146.63ZM152,178a74.09,74.09,0,0,1-74-74,26,26,0,0,1,22.42-25.75l12.66,25.32-10.39,15.58a6,6,0,0,0-.54,5.63,54.43,54.43,0,0,0,29.07,29.07,6,6,0,0,0,5.63-.54l15.58-10.39,25.32,12.66A26,26,0,0,1,152,178ZM128,26A102,102,0,0,0,38.35,176.69L26.73,211.56a14,14,0,0,0,17.71,17.71l34.87-11.62A102,102,0,1,0,128,26Zm0,192a90,90,0,0,1-45.06-12.08,6.09,6.09,0,0,0-3-.81,6.2,6.2,0,0,0-1.9.31L40.65,217.88a2,2,0,0,1-2.53-2.53L50.58,178a6,6,0,0,0-.5-4.91A90,90,0,1,1,128,218Z"/></svg>`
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
        iconSpan.innerHTML = ICONS[item.icone] || ICONS.dente;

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
          `Oi Dra. Mona Lisa! Tenho interesse em ${item.nome} e gostaria de agendar uma avaliação.`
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

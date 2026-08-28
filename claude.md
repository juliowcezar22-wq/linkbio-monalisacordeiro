# CLAUDE.md — Organizador de Links | Dra. Mona Lisa Cordeiro

Arquivo de contexto do projeto. Leia este documento por completo antes de gerar qualquer código. Ele é a fonte da verdade sobre marca, estrutura, conteúdo e padrões. Em caso de dúvida, siga este arquivo.

> **Histórico:** este projeto nasceu de um link-in-bio de outra profissional (Dra. Raísa Santos, biomédica esteta, paleta olive/terracota). Ele foi **rebrandeado por completo** para a Dra. Mona Lisa Cordeiro. Nada da marca anterior deve reaparecer: nem cores, nem textos, nem logos, nem fotos.

---

## 1. Visão geral

Página única de organizador de links (link-in-bio) para a **Dra. Mona Lisa Cordeiro, cirurgiã-dentista** — Mestre e Doutora, Especialista em Dentística, com mais de 13 anos de atuação. Instagram: [@dramonalisacordeiro](https://instagram.com/dramonalisacordeiro).

A página vai no link da bio do Instagram dela, então é **mobile-first** e precisa carregar rápido.

Objetivo de negócio: levar a visitante para o agendamento (WhatsApp) com o menor atrito possível, transmitindo autoridade técnica e a estética premium da marca.

---

## 2. Stack e decisões técnicas

- Site estático: **HTML + CSS + um JS mínimo**. Sem frameworks, sem build, sem dependências externas além das fontes do Google.
- Motivo: link-in-bio precisa abrir instantâneo e ser fácil de hospedar na Vercel (deploy direto da pasta).
- Tudo configurável (links e textos) fica num único objeto `CONFIG` no topo de `js/main.js`; a página de tratamentos tem o seu equivalente (`WHATSAPP` + `PROCEDIMENTOS`) no topo de `js/procedimentos.js`.
- Sem localStorage ou qualquer storage de navegador.
- Acessível e semântico (tags corretas, alt em imagens, contraste adequado).

---

## 3. Estrutura de pastas e arquivos

```
linkbio-monalisacordeiro/
├── index.html
├── procedimentos.html
├── css/
│   └── styles.css
├── js/
│   ├── main.js
│   └── procedimentos.js
├── assets/
│   ├── images/
│   │   └── monalisacordeiro.jpg   (foto do hero + fundo desfocado)
│   └── favicon.png                (TODO: ainda é o monograma da marca anterior)
├── claude.md
└── README.md
```

Para qualquer asset que ainda não exista, gere um **placeholder** funcional e deixe o caminho correto referenciado. Nunca quebre o layout por falta de imagem.

---

## 4. Identidade visual

### Paleta (derivada da identidade visual dela: blazer navy sobre fundo dourado/camel)

| Token CSS      | Hex       | Uso                                                 |
|----------------|-----------|-----------------------------------------------------|
| `--navy`       | `#1B2A47` | Cor-mãe: barra superior, hero, rodapé               |
| `--navy-deep`  | `#101B30` | Bloco do nome, texto do corpo e texto sobre dourado |
| `--gold`       | `#B08D57` | Botões, CTAs e acentos                              |
| `--gold-hover` | `#C6A473` | Hover dos botões (clareia o dourado)                |
| `--gold-ink`   | `#7E612D` | Dourado escuro p/ texto dourado sobre creme         |
| `--champagne`  | `#E0D0B0` | Detalhes, bordas e subtítulos                       |
| `--cream`      | `#F6F1E8` | Fundo do corpo e texto sobre navy                   |

**Regras de contraste — obrigatórias, todas já verificadas em WCAG AA (≥ 4.5:1):**

- Texto sobre navy → `--cream` (12,7:1).
- Texto sobre dourado → `--navy-deep` (5,6:1). **Creme sobre dourado falha (2,8:1) — nunca use.**
- Dourado como *texto* sobre creme → `--gold-ink` (5,1:1). **O `--gold` puro como texto falha (2,8:1).**
- O hover dos botões **clareia** o dourado. Escurecer derruba o contraste com o texto navy para 4,2:1.
- Nunca preto puro.

Ao introduzir qualquer cor nova, calcule o contraste antes de usar.

### Tipografia (Google Fonts)

- Títulos, nome e destaques: **Bodoni Moda**. Pesos 500 e 600, itálico 500.
  Didone de alto contraste, com itálico real. Alternativa aprovada, para um ar mais
  delicado: **Cormorant Garamond**. Evitar Prata e Marcellus: não têm itálico real e o
  navegador sintetiza, o que degrada o "Sobre *mim*".
- Corpo, labels e botões: **Poppins**. Pesos 300, 400, 500.
- Usar `<link rel="preconnect">` para fonts.gstatic.com e carregar com `display=swap`.

### Tom da marca

Premium, técnico e acolhedor. Autoridade clínica sem frieza. O sorriso natural como resultado: "ciência, cuidado e estética em cada detalhe".

---

## 5. Estrutura da página (ordem de cima para baixo)

Container central com `max-width: 430px`, centralizado, fundo creme. Em telas maiores, fica centralizado como um cartão.

1. **Barra superior** (sobreposta na foto, com scrim navy): à esquerda "DRA. MONA LISA CORDEIRO", à direita "ESPECIALISTA EM DENTÍSTICA".
2. **Hero**: foto profissional ocupando a largura, proporção 1:1.
3. **Bloco do nome** (fundo navy-deep): "Mona Lisa Cordeiro" em Bodoni Moda, creme. Abaixo, "ESPECIALISTA EM DENTÍSTICA" em champagne. Se `CONFIG.logoNome` estiver preenchido, a logo substitui o texto.
4. **Pill central**: "Acesse meus links", contorno dourado, texto `--gold-ink`.
5. **Botões principais** (dourado cheio, texto navy-deep, ícone à esquerda, ~14px de raio): renderizados a partir de `CONFIG.botoes`. Alvo de toque mínimo 48px.
6. **Sobre mim**: título "Sobre *mim*" em Bodoni Moda, com "mim" em itálico. Parágrafos de `CONFIG.sobre`.
7. **Depoimento** (opcional, `CONFIG.depoimento`): imagem abaixo do Sobre. Vazio hoje.
8. **Titulações**: lista de `CONFIG.titulacoes`, cada item com ícone de selo dourado.
9. **Rodapé** (fundo navy): monograma "MC" em Bodoni Moda (ou `CONFIG.logoRodape`), e a assinatura "DRA. MONA LISA CORDEIRO · ESPECIALISTA EM DENTÍSTICA".

A página `procedimentos.html` repete a moldura (barra com "Voltar", cartão, rodapé) e lista os tratamentos agrupados por categoria, cada um com CTA para o WhatsApp. Nenhum preço é exibido (decisão de marca).

---

## 6. Conteúdo e microcopy

A fonte única da verdade é o objeto `CONFIG` no topo de `js/main.js` e o par `WHATSAPP` + `PROCEDIMENTOS` no topo de `js/procedimentos.js`. Não duplique textos no HTML.

### Mapa de ícones

**Phosphor Icons, peso Light** (MIT), embutidos inline nos objetos `ICONS` — nenhuma biblioteca é carregada em runtime, então a regra de "sem dependências externas" continua valendo. Todos usam `fill="currentColor"` e herdam a cor do texto.

Home: `agenda`, `estrela`, `local`, `instagram`, `cursos`, `selo`. Procedimentos: `dente`, `lente`, `clareamento`, `resina`, `coroa`, `cirurgia`, `sorriso`, `protese`, `implante`, `harmonizacao`, `odontopediatria`, `whatsapp`.

Para trocar um ícone, pegue o SVG em [phosphoricons.com](https://phosphoricons.com) no peso Light e substitua o conteúdo da chave. Mantenha o peso Light: pesos mais grossos quebram a leveza da marca.

### Pendências de conteúdo

Ver a seção "TODOs de conteúdo" do `README.md` — ela é a lista viva. Em resumo: WhatsApp (bloqueador), logo/monograma, favicon, número do CRO, confirmação da lista de procedimentos e imagem de Open Graph.

---

## 7. SEO, meta e compartilhamento

No `<head>` das duas páginas:

- `<title>Dra. Mona Lisa Cordeiro | Especialista em Dentística</title>`
- meta description curta sobre odontologia estética e sorriso natural.
- `<meta name="theme-color" content="#1B2A47">`
- Open Graph: `og:title`, `og:description`, `og:type=website`, `og:locale`. **TODO:** `og:image` 1200×630.
- Twitter card `summary_large_image`.
- Favicon a partir do monograma dela (TODO).
- `lang="pt-BR"`.

---

## 8. Acessibilidade e performance

- HTML semântico: `header`, `main`, `section`, `footer`, `nav` para os links.
- `alt` descritivo em todas as imagens.
- `loading="lazy"` nas imagens fora do hero.
- Contraste mínimo AA — ver a tabela da seção 4.
- Alvos de toque com no mínimo 48px.
- Sem rolagem horizontal em nenhuma largura (verificado em 390px).
- Links externos abrem em nova aba com `rel="noopener noreferrer"`.
- CSS leve, sem frameworks; um único `styles.css` usando as variáveis da paleta.

---

## 9. O que NÃO fazer

- **Não reintroduzir nada da marca anterior**: paleta olive (`#656646`) / marrom (`#513B30`) / terracota (`#70330E`), o título "Biomédica Esteta", o monograma "RS", nem as imagens `DraRaisaMarrom.webp`, `Depoimento-Sorrindo.webp`, `LogoRaisa-cream.webp`, `LogoFooter-cream.webp` (são de outra pessoa e não podem ser publicadas).
- Não usar gradientes pesados, sombras exageradas, neon ou animações chamativas.
- **Não inventar titulações, números, CRO, endereço, valores ou procedimentos.** Usar placeholders e marcar como TODO. Credenciais de saúde não confirmadas não vão ao ar.
- Não inventar número de WhatsApp. Enquanto não houver o real, manter a âncora `#TODO-WHATSAPP`.
- Não usar bibliotecas externas além das fontes do Google.
- Não deixar links quebrados: usar âncoras placeholder quando o destino real ainda não existir.

---

## 10. Entrega (definition of done)

1. Página renderiza completa em 390px de largura sem rolagem horizontal e centralizada no desktop.
2. Todos os textos e links saindo dos objetos de configuração.
3. Placeholders visuais no lugar das imagens ausentes.
4. Contraste AA verificado para todo par texto/fundo novo.
5. SEO/meta e favicon configurados.
6. README com TODOs de conteúdo atualizados.

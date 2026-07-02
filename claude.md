# CLAUDE.md — Organizador de Links | Dra. Raísa Santos

Arquivo de contexto do projeto. Leia este documento por completo antes de gerar qualquer código. Ele é a fonte da verdade sobre marca, estrutura, conteúdo e padrões. Em caso de dúvida, siga este arquivo.

-

## 1. Visão geral

Construir uma página única de organizador de links (link-in-bio) para a **Dra. Raísa Santos, Biomédica Esteta**. A página vai no link da bio do Instagram dela, então é **mobile-first** e precisa carregar rápido.

Objetivo de negócio: levar a visitante para o agendamento (WhatsApp) com o menor atrito possível, transmitindo autoridade e a estética premium da marca.

Referência de layout: estilo "link-in-bio premium" (foto de topo, botões largos, seção sobre, titulações). NÃO clonar nenhum modelo pronto. Modelar a estrutura, mas a identidade visual é 100% da marca abaixo.

-

## 2. Stack e decisões técnicas

- Site estático: **HTML + CSS + um JS mínimo**. Sem frameworks, sem build, sem dependências externas além das fontes do Google.
- Motivo: link-in-bio precisa abrir instantâneo e ser fácil de hospedar na Vercel (deploy direto da pasta).
- Tudo configurável (links e textos) deve ficar num único objeto `CONFIG` no topo de `js/main.js`, para edição sem tocar no HTML.
- Sem localStorage ou qualquer storage de navegador.
- Acessível e semântico (tags corretas, alt em imagens, contraste adequado).

-

## 3. Estrutura de pastas e arquivos (criar tudo)

```
dra-raisa-linkinbio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── images/
│   │   ├── hero.jpg            (foto profissional da Dra. — placeholder por enquanto)
│   │   ├── og-image.jpg        (1200x630, preview ao compartilhar — placeholder)
│   │   ├── antes-depois-1.jpg  (opcional)
│   │   ├── antes-depois-2.jpg  (opcional)
│   │   └── antes-depois-3.jpg  (opcional)
│   ├── logo/
│   │   ├── monograma.svg       (monograma RS — placeholder)
│   │   └── logo-completa.svg   (logo completa — placeholder)
│   └── favicon.png             (usar o monograma)
├── CLAUDE.md
└── README.md
```

Para qualquer asset que ainda não exista, gere um **placeholder** funcional (retângulo na cor da marca com o texto do que vai ali) e deixe o caminho correto referenciado, para que basta a Dra. trocar o arquivo depois. Nunca quebre o layout por falta de imagem.

-

## 4. Identidade visual

### Paleta (oficial do manual da marca)

| Token CSS        | Hex       | Uso                                         |
|------------------|-----------|---------------------------------------------|
| `--olive`        | `#656646` | Cor-mãe: barra superior, hero, rodapé       |
| `--brown`        | `#513B30` | Bloco do nome e textos escuros              |
| `--terracotta`   | `#70330E` | Botões, CTAs e acentos (o lado "mulherão")  |
| `--sand`         | `#D1C1A8` | Detalhes, placeholders, faixas              |
| `--cream`        | `#F4EFE7` | Fundo do corpo e texto sobre fundos escuros |

Regras de contraste: texto sobre olive/marrom/terracota usa `--cream`. Texto sobre creme/areia usa `--brown`. Nunca preto puro.

### Tipografia (Google Fonts)

- Títulos, nome e destaques: **Playfair Display** (serifada alta-contraste, imita a logo). Pesos 500 e 600, itálico 500.
- Corpo, labels e botões: **Poppins**. Pesos 300, 400, 500.
- Usar `<link rel="preconnect">` para fonts.gstatic.com e carregar com `display=swap`.

### Tom da marca

Country premium, terroso, elegante. Força e autenticidade. "Beleza, técnica e personalidade". Acolhedor e confiante, nunca clínico-frio.

-

## 5. Estrutura da página (ordem de cima para baixo)

Container central com `max-width: 430px`, centralizado, fundo creme. Em telas maiores, fica centralizado como um cartão.

1. **Barra superior** (fundo olive, fina): à esquerda "DRA. RAÍSA SANTOS", à direita "BIOMÉDICA ESTETA". Fonte Poppins, `letter-spacing`, maiúsculas, tamanho pequeno.
2. **Hero** (fundo olive): foto profissional da Dra. ocupando a largura, altura confortável. Se não houver foto, placeholder olive com ícone e legenda.
3. **Bloco do nome** (fundo marrom): "Raísa Santos" em Playfair Display grande, centralizado, creme. Abaixo, subtítulo "BIOMÉDICA ESTETA" em Poppins com letter-spacing, em areia.
4. **Pill central**: texto "Acesse meus links", contorno terracota, cantos totalmente arredondados, fundo transparente, texto terracota.
5. **Botões principais** (terracota cheio, creme no texto, ícone à esquerda, cantos arredondados ~14px, largura total, espaçamento entre eles): renderizar a partir de `CONFIG.botoes`. Estado hover sutil (escurecer levemente e leve elevação). Alvo de toque mínimo 48px de altura.
6. **Sobre mim**: título "Sobre *mim*" em Playfair, com a palavra "mim" em itálico (marrom). Em seguida os parágrafos de `CONFIG.sobre`.
7. **Antes e depois** (opcional, controlado por `CONFIG.mostrarAntesDepois`): grade de 3 colunas com miniaturas arredondadas. Padrão desligado até haver fotos com autorização de imagem.
8. **Titulações**: título "Titulações" em Playfair. Lista vinda de `CONFIG.titulacoes`, cada item com um ícone de selo em terracota à esquerda.
9. **Rodapé** (fundo olive): monograma RS centralizado em Playfair, abaixo a assinatura "DRA. RAÍSA SANTOS · BIOMÉDICA ESTETA" em Poppins pequeno, e um crédito discreto "Desenvolvido por B2C Gestão".

-

## 6. Conteúdo e microcopy

### Objeto CONFIG (fonte única da verdade, no topo de js/main.js)

```js
const CONFIG = {
  nome: "Raísa Santos",
  subtitulo: "BIOMÉDICA ESTETA",

  // Troque os links abaixo. Use o formato wa.me para WhatsApp.
  botoes: [
    { texto: "Agende sua avaliação",       icone: "agenda",    url: "https://wa.me/55XXXXXXXXXXX?text=Oi%2C%20quero%20agendar%20uma%20avalia%C3%A7%C3%A3o" },
    { texto: "Procedimentos & valores",    icone: "estrela",   url: "#PROCEDIMENTOS" },
    { texto: "Localização da clínica",     icone: "local",     url: "#MAPS" },
    { texto: "Instagram",                  icone: "instagram", url: "https://instagram.com/draraisasantos_" }
  ],

  sobre: [
    "Sou Biomédica Esteta e dedico minha trajetória a realçar a beleza natural de cada mulher com técnica, segurança e um olhar atento ao que te faz única.",
    "Acredito que estética vai muito além da aparência: é sobre autoestima, autoconfiança e o prazer de se reconhecer no espelho.",
    "Aqui você encontra ciência, sensibilidade e personalidade em cada detalhe, sempre respeitando a sua essência."
  ],

  mostrarAntesDepois: false,
  antesDepois: [
    "assets/images/antes-depois-1.jpg",
    "assets/images/antes-depois-2.jpg",
    "assets/images/antes-depois-3.jpg"
  ],

  // CONFIRMAR COM A DRA. antes de publicar (placeholders abaixo).
  titulacoes: [
    "Graduada em Biomedicina",
    "Habilitada em Estética pelo CRBM",
    "Especialista em Estética Avançada",
    "Cursos de aperfeiçoamento na área",
    "Membro de sociedade da especialidade"
  ],

  credito: "Desenvolvido por B2C Gestão"
};
```

### Mapa de ícones

Implemente os ícones como SVG inline (sem libs). Mapeie as chaves: `agenda` (calendário/coração), `estrela` (brilho), `local` (pin de mapa), `whatsapp`, `instagram`, `selo` (rosette para as titulações). Todos herdam a cor do texto.

### Pendências de conteúdo (deixar marcado como TODO no README)

- Foto de hero da Dra.
- Links reais: WhatsApp de agendamento, página de procedimentos/valores, Google Maps, Instagram.
- Titulações reais (formação, CRBM, especializações, número de cursos).
- Fotos de antes e depois somente com autorização de imagem assinada das pacientes.

-

## 7. SEO, meta e compartilhamento

No `<head>` do index.html:

- `<title>Dra. Raísa Santos | Biomédica Esteta</title>`
- meta description curta sobre estética e beleza natural.
- `<meta name="theme-color" content="#656646">`
- Open Graph completo: `og:title`, `og:description`, `og:image` (assets/images/og-image.jpg), `og:type=website`.
- Twitter card `summary_large_image`.
- Favicon a partir do monograma.
- `lang="pt-BR"`.

-

## 8. Acessibilidade e performance

- HTML semântico: `header`, `main`, `section`, `footer`, `nav` para os links.
- `alt` descritivo em todas as imagens.
- `loading="lazy"` nas imagens fora do hero.
- Contraste mínimo AA entre texto e fundo.
- Alvos de toque com no mínimo 48px.
- Sem rolagem horizontal em nenhuma largura.
- Links externos abrem em nova aba com `rel="noopener"`.
- CSS leve, sem frameworks; um único arquivo styles.css usando as variáveis da paleta.

-

## 9. O que NÃO fazer

- Não clonar nenhum modelo de referência nem usar paleta mauve/rosada.
- Não usar gradientes pesados, sombras exageradas, neon ou animações chamativas. Elegância terrosa e sutil.
- Não inventar titulações, números ou credenciais. Usar os placeholders e marcar como TODO.
- Não usar bibliotecas externas além das fontes do Google.
- Não deixar nenhum link quebrado: usar âncoras placeholder quando o destino real ainda não existir.

-

## 10. Entrega (definition of done)

1. Estrutura de pastas e arquivos criada conforme a seção 3.
2. Página renderiza completa em 390px de largura sem rolagem horizontal e também centralizada no desktop.
3. Todos os textos e links saindo do objeto CONFIG.
4. Placeholders visuais no lugar das imagens ainda ausentes.
5. SEO/meta e favicon configurados.
6. README.md com: como rodar localmente, onde editar links/textos (CONFIG), lista de TODOs de conteúdo e passos de deploy na Vercel.
7. Ao final, um resumo do que foi criado e o passo a passo para a Dra. trocar foto e links.
# Dra. Mona Lisa Cordeiro — Organizador de Links (Link-in-bio)

Página única, mobile-first, para o link da bio do Instagram da **Dra. Mona Lisa Cordeiro** — cirurgiã-dentista, Mestre e Doutora, Especialista em Dentística ([@dramonalisacordeiro](https://instagram.com/dramonalisacordeiro)). HTML + CSS + um JS mínimo, sem frameworks e sem build. Carrega rápido e é fácil de hospedar.

> A fonte da verdade de marca, cores e conteúdo é o [`claude.md`](claude.md) somado ao `CONFIG` no topo dos arquivos JS. Este README cobre a operação do dia a dia.

---

## 📁 Estrutura

```
linkbio-monalisacordeiro/
├── index.html                      Estrutura semântica da página + SEO/meta
├── procedimentos.html              Página de tratamentos
├── css/
│   └── styles.css                  Estilos (paleta da marca em variáveis CSS)
├── js/
│   ├── main.js                     CONFIG (links/textos) + renderização + ícones SVG
│   └── procedimentos.js            PROCEDIMENTOS + ícones odontológicos
├── assets/
│   ├── images/
│   │   ├── monalisacordeiro.jpg     Foto do topo (hero) + fundo desfocado
│   │   ├── Monalisa2.jpg            Foto abaixo do "Sobre mim" (o carrossel a sobrepõe)
│   │   ├── logo-escrita.png         Wordmark — bloco do nome e rodapé
│   │   └── logo-monograma.png       Monograma "ML" (alternativa para o rodapé)
│   ├── carrossel/                   8 fotos otimizadas do carrossel (308 KB no total)
│   ├── procedimentos/               ORIGINAIS das fotos (9 MB) — fonte, não publicar
│   └── favicon.png                  Favicon — ⚠️ ainda é o monograma da marca ANTERIOR
├── claude.md
└── README.md
```

> ⚠️ **Assets da marca anterior.** Este projeto nasceu de um link-in-bio de outra
> profissional. Os arquivos `DraRaisaMarrom.webp`, `Depoimento-Sorrindo.webp`,
> `LogoRaisa-cream.webp` e `LogoFooter-cream.webp` ainda estão em `assets/images/`
> mas **não são mais referenciados por nenhuma página** — são fotos e logos de outra
> pessoa e **não podem ser publicados**. Podem ser apagados com segurança.

---

## 🎨 Paleta (navy & dourado)

Cores derivadas da identidade visual da Dra. Mona Lisa (blazer navy sobre fundo
dourado/camel). Ficam em variáveis CSS no topo de [`css/styles.css`](css/styles.css) —
troque ali e a mudança vale para as duas páginas.

| Token          | Hex       | Uso                                                 |
|----------------|-----------|-----------------------------------------------------|
| `--navy`       | `#1B2A47` | Cor-mãe: barra superior, hero, rodapé               |
| `--navy-deep`  | `#101B30` | Bloco do nome, texto do corpo e texto sobre dourado |
| `--gold`       | `#B08D57` | Botões, CTAs e acentos                              |
| `--gold-hover` | `#C6A473` | Hover dos botões (**clareia** o dourado)            |
| `--gold-ink`   | `#7E612D` | Dourado escuro p/ texto dourado sobre creme         |
| `--champagne`  | `#E0D0B0` | Detalhes, bordas e subtítulos                       |
| `--cream`      | `#F6F1E8` | Fundo do corpo e texto sobre navy                   |

**Regras de contraste (verificadas em WCAG AA, ≥ 4.5:1):**

- Texto sobre navy → `--cream` (12,7:1)
- Texto sobre dourado → `--navy-deep` (5,6:1). Creme sobre dourado **falha** (2,8:1), não use.
- Dourado como *texto* sobre creme → `--gold-ink` (5,1:1). O `--gold` puro **falha** (2,8:1).
- O hover **clareia** o botão em vez de escurecer: escurecer derrubaria o contraste
  com o texto navy para 4,2:1.

---

## ▶️ Como rodar localmente

Não há build nem dependências. Escolha uma opção:

**Opção 1 — abrir direto:** dê duplo clique em `index.html`. (As fontes do Google exigem internet.)

**Opção 2 — servidor local (recomendado):** a partir da pasta do projeto:

```bash
python -m http.server 5500      # abra http://localhost:5500
# ou, com Node:
npx serve .
```

---

## ✏️ Onde editar links e textos (CONFIG)

**Tudo o que é editável está no objeto `CONFIG`, no topo de [`js/main.js`](js/main.js).** Não é preciso tocar no HTML nem no CSS.

| O que trocar             | Campo no CONFIG           |
|--------------------------|---------------------------|
| Nome exibido             | `nome`                    |
| Subtítulo                | `subtitulo`               |
| Foto do topo (hero)      | `foto`                    |
| Logo do bloco do nome    | `logoNome`                |
| Monograma do rodapé      | `monograma`               |
| Logo do rodapé           | `logoRodape`              |
| Botões / links           | `botoes[]`                |
| Texto "Sobre mim"        | `sobre[]`                 |
| Imagem abaixo do Sobre   | `depoimento`              |
| Titulações               | `titulacoes[]`            |
| Fotos do carrossel       | `carrossel[]`             |
| Velocidade do carrossel  | `carrosselRitmo`          |

### Trocar a FOTO do topo

1. Salve a nova foto (quadrada fica melhor) e coloque em `assets/images/`.
2. Aponte o campo `foto` para o novo arquivo (ex.: `assets/images/minha-foto.webp`).
3. Se `foto` ficar vazio (`""`), aparece um placeholder elegante no lugar.

> Dica de performance: prefira **WebP**. As imagens atuais foram convertidas para WebP e ficaram muito mais leves.

### Trocar os LINKS / BOTÕES

Cada botão é um item em `botoes`:

```js
{ texto: "Agende sua avaliação", icone: "agenda", url: "https://wa.me/55DDDNUMERO?text=..." }
```

- `texto`: o que aparece no botão.
- `url`: o destino. Para WhatsApp use `https://wa.me/55DDDNUMERO?text=mensagem%20opcional`.
- `icone`: um de `agenda`, `estrela`, `local`, `instagram`, `cursos`.

> **Ícones:** são do [Phosphor Icons](https://phosphoricons.com) (MIT) no peso **Light**,
> embutidos inline no objeto `ICONS` de cada JS. Nenhuma biblioteca é carregada — para
> trocar um ícone, copie o SVG do site no peso Light e substitua o conteúdo da chave.
- Links que começam com `http` abrem em nova aba automaticamente.

---

---

## 🎞️ Carrossel de resultados

Faixa de fotos que corre sozinha, em loop infinito, sobrepondo o rodapé da foto que
fica abaixo do "Sobre mim". É **CSS puro** (sem biblioteca, sem JS de animação): o
`main.js` duplica a lista e o CSS desloca a faixa exatamente `-50%`, então a segunda
cópia entra no ponto em que a primeira saiu — sem emenda visível.

### Trocar as fotos

Edite `CONFIG.carrossel` em [`js/main.js`](js/main.js). A ordem do array é a ordem de
exibição; lista vazia (`[]`) esconde a seção inteira.

```js
carrossel: [
  { src: "assets/carrossel/antesxdepois.jpg", alt: "descrição da imagem" },
  ...
]
```

### Ajustar ritmo e sobreposição

| O que                                   | Onde                                              |
|-----------------------------------------|---------------------------------------------------|
| Velocidade (segundos por foto)          | `CONFIG.carrosselRitmo` em `js/main.js` (padrão 5) |
| Tamanho do card                         | `--carrossel-card` em `css/styles.css` (132px)     |
| Espaço entre cards                       | `--carrossel-gap` (10px)                          |
| **Quanto sobrepõe a foto de cima**      | `--carrossel-sobreposicao` (`0.6` = 60%)          |

As pontas **não** têm esmaecido. Um fade ali é transparência: como a faixa fica
metade sobre a foto e metade sobre o fundo creme, a cor de baixo aparece por dentro
do card e o corta ao meio. O corte seco na beirada é o comportamento correto aqui.
Cada card tem uma borda creme de 1px.

O carrossel respeita `prefers-reduced-motion`: para quem pediu menos animação no
sistema, ele para e vira uma faixa de rolagem manual.

### ⚠️ Antes de publicar as fotos de pacientes

As imagens do carrossel são de pacientes reais. A [Resolução CFO-196/2019](https://website.cfo.org.br/resolucao-cfo-196-2019/)
**permite** divulgar "antes e depois", mas com regras:

- É obrigatória a **autorização formal do paciente** para cada imagem, com a finalidade
  de uso declarada. Só publique com os termos assinados em mãos.
- Valem apenas imagens de **diagnóstico** (antes) e **resultado final** (depois) — é
  vedado exibir o "durante" do procedimento ou tecidos biológicos.
- Nada de sensacionalismo ou promessa de resultado no texto que acompanha.
- A divulgação é do **profissional**, não da pessoa jurídica — esta página é da Dra.,
  o que está correto.

### Otimização das imagens

Os originais em `assets/procedimentos/` têm 3375×3375 e somam **9 MB** — inviável para
um link-in-bio. As versões publicadas em `assets/carrossel/` foram recortadas em
quadrado e reduzidas para 480px (~**308 KB no total**, 29× menor). Para regerar depois
de trocar um original:

```bash
sips -c <lado> <lado> --resampleHeightWidthMax 480 -s format jpeg -s formatOptions 68 \
     assets/procedimentos/FOTO.jpg --out assets/carrossel/foto.jpg
```

> `sips` (nativo do macOS) lê WebP mas **não escreve** — por isso JPEG. Se tiver
> `cwebp` instalado, WebP economizaria mais ~30%.

---

## ✅ TODOs de conteúdo

- [x] Foto do topo — **pronta** (`assets/images/monalisacordeiro.jpg`)
- [x] Instagram — `@dramonalisacordeiro` (confirmado na bio oficial)
- [x] Cursos — `@monalisacordeirocursos` (confirmado na bio oficial)
- [x] **WhatsApp** — `55 75 8148-3156` (atendimento da clínica), aplicado no botão
      "Agende sua avaliação" e em todos os CTAs da página de procedimentos.
      ⚠️ São 8 dígitos após o DDD, formato de **fixo**. Funciona se a clínica usa
      WhatsApp Business em linha fixa. Se for celular, falta o `9` na frente
      (`5575981483156`). **Teste o botão antes de publicar.**
- [x] **Logo** — wordmark aplicado no bloco do nome e no rodapé das duas páginas.
      O monograma "ML" (`logo-monograma.png`) está disponível como alternativa para o
      rodapé: basta trocar `CONFIG.logoRodape` em [`js/main.js`](js/main.js).
- [ ] **Autorização dos pacientes** do carrossel (Resolução CFO-196/2019) — ver acima.
- [ ] **Favicon** — `assets/favicon.png` ainda é o monograma da marca anterior. Trocar.
- [ ] **Titulações** — as quatro atuais vieram da bio oficial (Mestre e Doutora,
      Especialista em Dentística, +13 anos, professora em cursos). Confirmar com a Dra.
      e **acrescentar o número do CRO**, que não foi possível verificar.
- [ ] **Lista de procedimentos** — a base foi **inferida** da especialidade, não de
      uma fonte sobre ela; confirmar item a item e o que ela **não** faz.
      Confirmados pelo cliente: implante dentário, harmonização orofacial e
      odontopediatria.
- [ ] **Endereço da clínica** — encontrado em registro público: Av. Getúlio Vargas, 792,
      sala 606, Ed. Ícone Tower, Centro, Feira de Santana/BA. Não há botão de localização
      hoje (foi removido de propósito). Confirmar antes de reativar.
- [ ] **Imagem de compartilhamento** (Open Graph) 1200×630 — não há tag `og:image` hoje.

---

## 🚀 Deploy na Vercel

A página é estática — sobe direto, sem build.

**Via GitHub (recomendado — deploy automático a cada `git push`):**

1. Suba este projeto para um repositório no GitHub (ex.: `linkbio-monalisacordeiro`).
2. Em [vercel.com](https://vercel.com): **Add New → Project → Import** o repositório.
3. *Framework Preset*: **Other** · *Build Command*: vazio · *Output Directory*: `.` (raiz).
4. **Deploy**. A cada `git push` na branch principal, a Vercel republica sozinha.

**Via CLI (deploy direto da pasta):**

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # produção
```

**Domínio próprio:** *Project → Settings → Domains*, adicione o domínio e aponte o DNS conforme a Vercel.

---

Desenvolvido por **B2C Gestão**.

# Dra. Raísa Santos — Organizador de Links (Link-in-bio)

Página única, mobile-first, para o link da bio do Instagram da **Dra. Raísa Santos, Biomédica Esteta**. HTML + CSS + um JS mínimo, sem frameworks e sem build. Carrega rápido (assets otimizados em **WebP**) e é fácil de hospedar.

> A fonte da verdade de marca, estrutura e conteúdo é o arquivo [`claude.md`](claude.md). Este README cobre a operação do dia a dia.

---

## 📁 Estrutura

```
LinkBio Raisa/
├── index.html                      Estrutura semântica da página + SEO/meta
├── css/
│   └── styles.css                  Estilos (paleta da marca em variáveis CSS)
├── js/
│   └── main.js                     CONFIG (links/textos) + renderização + ícones SVG
├── assets/
│   ├── images/
│   │   ├── DraRaisaMarrom.webp      Foto do topo (hero) + fundo desfocado
│   │   ├── Depoimento-Sorrindo.webp Foto + antes/depois abaixo do "Sobre mim"
│   │   ├── LogoRaisa-cream.webp     Logo do bloco do nome
│   │   ├── LogoFooter-cream.webp    Logo do rodapé
│   │   └── og-image.jpg             Preview ao compartilhar 1200×630 (PLACEHOLDER)
│   └── favicon.png                  Favicon (monograma)
├── claude.md
└── README.md
```

As imagens já são as **finais da marca** (exceto `og-image.jpg`, ainda placeholder). Para trocar qualquer uma, substitua o arquivo mantendo o mesmo nome, ou aponte outro caminho no `CONFIG`.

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
| Logo do rodapé           | `logoRodape`              |
| Botões / links           | `botoes[]`                |
| Texto "Sobre mim"        | `sobre[]`                 |
| Imagem abaixo do Sobre   | `depoimento`              |
| Titulações               | `titulacoes[]`            |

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
- `icone`: um de `agenda`, `estrela`, `local`, `instagram`.
- Links que começam com `http` abrem em nova aba automaticamente.

---

## ✅ TODOs de conteúdo

- [x] Foto do topo, logos e imagem de depoimento — **prontas**
- [x] Google Maps da clínica — **link real configurado**
- [ ] **WhatsApp** — confirmar o número. O informado tem 8 dígitos após o DDD; celular BR
      costuma ter 9 (ex.: `5575982278391`). Testar o botão "Agende sua avaliação".
- [ ] **Página de procedimentos & valores** — hoje o 2º botão também vai ao WhatsApp;
      trocar a `url` se houver uma página dedicada.
- [ ] **Instagram** — confirmar o @ no link.
- [ ] **Titulações reais** — formação, habilitação CRBM, especializações, cursos
      (os textos atuais são placeholders; **não publicar credenciais não confirmadas**).
- [ ] **Imagem de compartilhamento** (Open Graph) 1200×630 → `assets/images/og-image.jpg`.

---

## 🚀 Deploy na Vercel

A página é estática — sobe direto, sem build.

**Via GitHub (recomendado — deploy automático a cada `git push`):**

1. Suba este projeto para um repositório no GitHub (ex.: `linkbio-raisa`).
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

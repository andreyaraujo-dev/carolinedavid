# Guia de uso

## Pré-requisitos

- Node.js 20+

## Preparar e executar

```bash
npm install
npm run dev
```

Abra a URL exibida pelo Vite.

## Navegação

O menu leva às seções de trabalhos, social media, sobre e contato. Clicar em qualquer projeto abre um modal com todas as peças daquele trabalho; o modal fecha no `Esc`, no botão de fechar ou clicando fora.

As identidades visuais também têm página própria em `/case/:id` (por exemplo `/case/docie`), acessível pelo botão **Ver case completo** dentro do modal. O arquivo [`vercel.json`](../vercel.json) contém o rewrite que faz essas rotas funcionarem em acesso direto e no refresh; se publicar em outro servidor estático, configure um fallback equivalente para `index.html`.

Um `id` sem case — ou inexistente — redireciona para a home.

## Configurar o contato

Edite [`src/app/data/contact.ts`](../src/app/data/contact.ts):

```ts
export const WHATSAPP_NUMBER = '5541999998888'; // formato internacional, só dígitos
```

Enquanto `WHATSAPP_NUMBER` estiver vazio, os botões de WhatsApp não aparecem e o botão "Quero algo assim" do modal cai para e-mail. Instagram e e-mail também ficam nesse arquivo.

## Adicionar ou trocar um projeto

Os projetos ficam em [`src/app/data/projects.ts`](../src/app/data/projects.ts). Cada um descreve nome, rótulo, textos, imagens e as cores do cabeçalho do modal.

1. Coloque as imagens em `public/<pasta-do-projeto>/`, numeradas a partir de `1.webp`.
2. Crie ou edite o `Project` correspondente. Para pastas numeradas sequencialmente, use o helper `shots('pasta', quantidade, 'descrição')`, que já gera o `alt` de cada peça.
3. Inclua o projeto em `IDENTITIES` (identidades visuais) ou no array `projects` de uma das entradas de `AREAS` (social media).
4. Opcionalmente, dê à identidade um tema de card em `CARD_THEME`, dentro de [`BrandIdentities/index.tsx`](../src/app/components/BrandIdentities/index.tsx). Sem entrada no mapa, o card usa o tema claro padrão.
5. Para identidades visuais, preencha também `caseStudy` — é ele que habilita a página `/case/:id` e o botão "Ver case completo". O campo `year` é opcional: enquanto estiver vazio, o ano simplesmente não aparece.

Na página de case, a primeira imagem de `shots` vira a capa e as demais entram em "Aplicações".

As contagens de "N peças" e "N projetos · N peças" são calculadas a partir dos dados — não precisam ser atualizadas à mão.

Uma área com um único projeto é renderizada como card largo; com dois ou mais, vira grade de cards com imagem sobreposta.

## Tipografia e cores

Estão em [`src/styles/fonts.css`](../src/styles/fonts.css). Para usar a Mograph de verdade, coloque o arquivo em `public/fonts/` e descomente o bloco `@font-face` no topo do arquivo — o resto do site já aponta para `var(--font-display)`.

## Imagens

As imagens dos projetos são WebP, redimensionadas para no máximo 1600 px no maior lado e salvas com qualidade 80 — a pasta `public/` tem cerca de 10 MB. Ao adicionar peças novas, repita esse tratamento (Squoosh, `sharp` ou `imagemin`) antes de commitar: os originais dos mockups costumam ter dezenas de MB cada.

## Build

```bash
npm run build
```

O resultado gerado por Vite fica pronto para publicação em um servidor estático.

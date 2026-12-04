# Caroline David

Landing page e portfólio profissional para apresentação de serviços, abordagem de trabalho, projetos e canais de contato.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![React](https://img.shields.io/badge/React-TypeScript-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite)

## Visão geral

A página apresenta a profissional, as identidades visuais criadas por ela, o trabalho de social media agrupado por área de atuação, serviços, abordagem e contato. Cada projeto abre um modal com a galeria completa de peças, e as identidades visuais têm página de case própria em `/case/:id`.

## Stack

- React e TypeScript
- Vite
- Tailwind CSS
- Motion

## Executando

Pré-requisitos: Node.js 20+.

```bash
npm install
npm run dev
```

Abra a URL exibida pelo Vite. Para gerar a versão de produção:

```bash
npm run build
```

## Identidade visual

Paleta e tipografia ficam em [`src/styles/fonts.css`](src/styles/fonts.css) e são expostas ao Tailwind em [`src/styles/theme.css`](src/styles/theme.css).

| Token | Cor |
| --- | --- |
| `brand-magenta` | `#CD0B6A` |
| `brand-lime` | `#DBE585` |
| `brand-orange` | `#EF512C` |
| `brand-pink` | `#F3C1DA` |
| `brand-ink` | `#140A10` |
| `brand-paper` | `#FFFCF4` |

Tipografia: **Mograph** para display e **Space Grotesk** para texto. A Mograph não está no Google Fonts — enquanto o arquivo da fonte não for adicionado, a substituta é a Gabarito. Veja as instruções no topo de `src/styles/fonts.css`.

## Conteúdo da página

- Hero com apresentação e foto.
- Faixa rolante com as áreas de atuação.
- Identidades visuais: Aurea Acessórios, Dociê Confeitaria e noma café — cada uma com página de case (desafio, solução, paleta e aplicações).
- Social media agrupado por área: *Saúde e cuidado* (Viva Centro Optométrico, Doutor Lentes, Livia Meneses) e *Comunidade e eventos* (Acamp's).
- Serviços, abordagem e contato.

Veja o guia em [`docs/USAGE.md`](docs/USAGE.md).

## Screenshots

Use [`assets/screenshots/`](assets/screenshots/) para adicionar prints da landing page ao README. Exemplo:

```md
<!-- ![Seção inicial](assets/screenshots/hero.png) -->
```

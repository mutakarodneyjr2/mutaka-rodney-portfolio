# Mutaka Rodney | Software Engineering & Applied AI

My portfolio brings together a Django-backed alumni app, client storefronts and my current work on AI prompts. I’m a software engineering student at Victoria University in Kampala, Uganda.

**[Visit the portfolio](https://mutaka-rodney-portfolio.mutakarodney2.workers.dev/)** · [Budini case study](https://mutaka-rodney-portfolio.mutakarodney2.workers.dev/work/budini) · [About me](https://mutaka-rodney-portfolio.mutakarodney2.workers.dev/about)

## Selected work

| Project | What to explore |
| --- | --- |
| [Budini Alumni](https://mutaka-rodney-portfolio.mutakarodney2.workers.dev/work/budini) | Screens from the React Native app I’m building for Budini Secondary School alumni, backed by Django REST and PostgreSQL. |
| [Mnyama Sports World](https://mnyama-sports-world.pages.dev/) | A football catalogue with prices managed in Google Sheets and a shopping bag that turns into a WhatsApp order. [Source code](https://github.com/mutakarodneyjr2/mnyama-sports-world) |
| [ISHA Hair & Beauty](https://isha-hair-beauty-preview.pages.dev/) | A product showcase for a hair-care business in Jinja with product-specific WhatsApp enquiries. |

The homepage also introduces ACE AI and my interest in prompt injection. Commissioned graphics and motion work have their own pages.

## Run locally

Use Node.js 22 and npm. From the repository root, run the following in a terminal, including PowerShell in VS Code.

```sh
npm ci
npm run dev
```

Open the local address printed by Astro. To preview on a phone, connect it to the same Wi-Fi and open the network address printed by the development server.

```sh
npm run build
npm run preview
```

Astro writes the static site to `dist/`. The [Cloudflare configuration](wrangler.jsonc) points to that directory.

## Where things live

- [Project descriptions and contact links](src/data/content.ts) supply the homepage and case study.
- [Site pages](src/pages) include the homepage, About, Budini, visual work and motion.
- [Components](src/components) and [styles](src/styles) handle navigation, image previews and responsive layouts.
- [Static media](public/media) holds the project screens, portraits and video. The [public CV](public/Mutaka_Rodney_CV.pdf) is downloadable from the site.

<details>
<summary>Media and publishing notes</summary>

The videos in `public/media/` use H.264/AAC. Descriptions and credits can be edited in `src/data/content.ts`. Use client-approved images and contact details when changing the public portfolio or CV.

</details>

[Design reference in Figma](https://www.figma.com/design/hLnZ56gYxKwmAZ7CUToCpy)

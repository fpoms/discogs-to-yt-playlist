# Faited Systems Website

Source for [faited.systems](https://faited.systems), the website for Faited Systems, a loudspeaker design and manufacturing studio in Oakland, CA.

It's a single-page React app built with Vite, TypeScript, and [Mantine](https://mantine.dev/) UI components.

## Pages

| Route      | File                                           | Contents                          |
| ---------- | ---------------------------------------------- | --------------------------------- |
| `/`        | [src/pages/Home.tsx](src/pages/Home.tsx)       | Landing page and product overview |
| `/about`   | [src/pages/About.tsx](src/pages/About.tsx)     | Studio background                 |
| `/contact` | [src/pages/Contact.tsx](src/pages/Contact.tsx) | Sales and commission inquiry form |

Routing lives in [src/App.tsx](src/App.tsx), which also renders the header and nav bar. The theme is defined in [src/Theme.tsx](src/Theme.tsx).

## Getting started

Requires Node.js 18 or later.

```sh
npm install
npm run dev       # start the dev server with hot reload at http://localhost:5173
```

## Scripts

| Command              | Description                                           |
| -------------------- | ----------------------------------------------------- |
| `npm run dev`        | Start the Vite dev server                             |
| `npm run build`      | Type-check and build the production site into `dist/` |
| `npm run preview`    | Serve the production build locally                    |
| `npm test`           | Run the test suite once (Vitest)                      |
| `npm run test:watch` | Run tests in watch mode                               |
| `npm run lint`       | Run ESLint                                            |
| `npm run prettier`   | Check formatting of `.ts`/`.tsx` files with Prettier  |

## How it works

- **Contact form:** [Contact.tsx](src/pages/Contact.tsx) validates input with `@mantine/form` and posts it to [Web3Forms](https://web3forms.com/), which emails the submission. No backend server is needed.
- **Sitemap:** `vite-plugin-sitemap` writes `sitemap.xml` into `dist/` at build time for `/`, `/about`, and `/contact`. When you add a page, add its route to `dynamicRoutes` in [vite.config.ts](vite.config.ts).
- **Analytics:** `vite-plugin-radar` adds the Google Analytics tag, configured in [vite.config.ts](vite.config.ts).
- **Assets:** Images and logos are in [src/assets/](src/assets/). Static files served as-is (such as `robots.txt`) go in [public/](public/).

## Deployment

`npm run build` writes a static site to `dist/`, which can be served by any static host. Because the app uses client-side routing (`BrowserRouter`), the host must send `index.html` for unknown paths so that direct links to `/about` and `/contact` work.

## License

[MIT](LICENSE)

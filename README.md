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
| `npm run deploy`     | Test, build, and upload the site to the Droplet       |

## How it works

- **Contact form:** [Contact.tsx](src/pages/Contact.tsx) validates input with `@mantine/form` and posts it to [Web3Forms](https://web3forms.com/), which emails the submission. No backend server is needed.
- **Sitemap:** `vite-plugin-sitemap` writes `sitemap.xml` into `dist/` at build time for `/`, `/about`, and `/contact`. When you add a page, add its route to `dynamicRoutes` in [vite.config.ts](vite.config.ts).
- **Analytics:** `vite-plugin-radar` adds the Google Analytics tag, configured in [vite.config.ts](vite.config.ts).
- **Assets:** Images and logos are in [src/assets/](src/assets/). Static files served as-is (such as `robots.txt`) go in [public/](public/).

## Deployment

The site is served by nginx on a DigitalOcean Droplet (`164.92.70.71`) from `/var/www/faited.systems`. To deploy:

```sh
npm run deploy            # test, build, back up the live site, and upload dist/
DRY_RUN=1 npm run deploy  # show what would change without uploading
```

[scripts/deploy.sh](scripts/deploy.sh) needs SSH access as `root` on the Droplet. Before uploading, it copies the live site to `/var/www/faited.systems.bak-<timestamp>` on the server and keeps the 5 newest copies. After uploading, it checks that the main pages return 200. If a check fails, it prints the command to roll back. Set `DEPLOY_HOST`, `DEPLOY_PATH`, or `SITE_URL` to deploy somewhere else.

Because the app uses client-side routing, nginx is configured with `try_files $uri $uri/ /index.html` so that direct links to `/about` and `/contact` work.

## License

[MIT](LICENSE)

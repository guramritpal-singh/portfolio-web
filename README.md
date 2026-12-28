
# Portfolio [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fdillionverma%2Fportfolio)

Built with next.js, [shadcn/ui](https://ui.shadcn.com/), and [magic ui](https://magicui.design/), published on GitHub Pages.

# Features

- Setup only takes a few minutes by editing the [single config file](./src/data/resume.tsx)
- Built using Next.js 14, React, Typescript, Shadcn/UI, TailwindCSS, Framer Motion, Magic UI
- Includes case studies
- Responsive for different devices

# Getting Started Locally

1. Clone this repository to your local machine:

   ```bash
   git clone https://github.com/guramritpal-singh/portfolio-web.git
   ```

2. Move to the cloned directory

   ```bash
   cd portfolio-web
   ```

3. Install dependencies:

   ```bash
   pnpm install
   ```

4. Start the local Server:

   ```bash
   pnpm dev
   ```

5. Open the [Config file](./src/data/resume.tsx) and make changes

# Publish to GitHub Pages

The site is built as plain files, with no server. Every push to `main` publishes it to <https://guramritpal-singh.github.io/portfolio-web/>, using [pages.yml](./.github/workflows/pages.yml).

Set up once, on GitHub:

1. **Settings > Pages:** set **Source** to **GitHub Actions**. On a free account the repository has to be public.
2. Push to `main`, or run the workflow again from the **Actions** tab.

To build it on your own computer, run `npm run build`. The finished site is in `out/`.

# License

Licensed under the [MIT license](https://github.com/dillionverma/portfolio/blob/main/LICENSE.md).

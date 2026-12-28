import { withContentCollections } from "@content-collections/next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // GitHub Pages only serves files, so the build writes the whole site to out/
  output: "export",
  // /projects/1 becomes /projects/1/index.html, which GitHub Pages can serve
  trailingSlash: true,
  images: { unoptimized: true },
  // The folder the site is served from, such as /portfolio. Set by the workflow
  // in .github/workflows/pages.yml; empty for local development or a custom domain.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
};

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);

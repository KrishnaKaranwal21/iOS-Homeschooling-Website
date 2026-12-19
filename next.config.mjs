// Deployed to GitHub Pages as a project site, so every URL lives under the repo name.
const basePath = process.env.BASE_PATH ?? "/iOS-Homeschooling-Website";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};
export default nextConfig;

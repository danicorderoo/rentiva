const { vercelPreset } = require("@vercel/remix/vite");
const { defineConfig } = require("@remix-run/dev");

module.exports = defineConfig({
  presets: [vercelPreset()],
  serverModuleFormat: "esm",
  serverPlatform: "node",
  serverDependenciesToBundle: [
    /^@heroui\/.*/, // Agrupa todos los componentes HeroUI
    "chart.js",
    "react-chartjs-2",
    "framer-motion",
    "swiper",
    "zustand",
    /^@iconify\/.*/,
  ],
  future: {
    v2_errorBoundary: true,
    v2_meta: true,
    v2_normalizeFormMethod: true,
    v2_routeConvention: true,
    v2_headers: true,
    unstable_dev: true,
  },
  tailwind: true,
  postcss: true,
  watchPaths: ["./tailwind.config.js"],
  serverBuildPath: "build/index.js",
  publicPath: "/build/",
});

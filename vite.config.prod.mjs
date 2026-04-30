import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  logLevel: "silent",
  plugins: [
    vue(),
    VitePWA({
      registerType: "autoUpdate",
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
      },
      manifest: {
        name: "Ecoterra Map",
        short_name: "Ecoterra",
        description:
          "Ecoterra Map es una aplicación web que muestra un mapa interactivo con información sobre la comunidad",
        theme_color: "#ffffff",
        background_color: "#ffffff",
        display: "standalone",
        scope: "/ecoterra-cluster-1/",
        start_url: "/ecoterra-cluster-1/",
        icons: [
          {
            src: "img/icons/icon-48x48.png",
            sizes: "48x48",
            type: "image/png",
          },
          {
            src: "img/icons/icon-72x72.png",
            sizes: "72x72",
            type: "image/png",
          },
          {
            src: "img/icons/icon-96x96.png",
            sizes: "96x96",
            type: "image/png",
          },
          {
            src: "img/icons/icon-144x144.png",
            sizes: "144x144",
            type: "image/png",
          },
          {
            src: "img/icons/icon-152x152.png",
            sizes: "152x152",
            type: "image/png",
          },
          {
            src: "img/icons/icon-180x180.png",
            sizes: "180x180",
            type: "image/png",
          },
          {
            src: "img/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "img/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "img/icons/icon-1024x1024.png",
            sizes: "1024x1024",
            type: "image/png",
          },
        ],
      },
    }),
  ],
  base: "/ecoterra-cluster-1/", // Si se quiere un preview cambiar a /
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "NaviSafe - Women Safety",
        short_name: "NaviSafe",
        description: "Your safety, our mission. Navigate with confidence.",
        theme_color: "#0A0A1F",
        background_color: "#0A0A1F",
        display: "standalone",
        start_url: "/",
        icons: [],
      },
    }),
  ],
  server: {
    port: 5173,
  },
});

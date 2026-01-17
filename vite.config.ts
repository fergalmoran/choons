import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
  server: {
    allowedHosts: ["home.ferg.al", "home.fergl.ie", "localhost"],
    port: 3000,
    open: false,
  },
  build: {
    outDir: "build",
  },
});

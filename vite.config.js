import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: '../DoctorPortfolio_backend_laravel/public',
    emptyOutDir: false,
    manifest: true,
    rollupOptions: {
      input: './index.html'
    }
  },
  base: '/'
});

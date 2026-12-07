import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { validateProductionConfig } from "./src/config/validateProductionConfig.js";
// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  if (mode === "production") {
    const configDirectory = fileURLToPath(new URL(".", import.meta.url));
    const env = loadEnv(mode, configDirectory, "");
    validateProductionConfig({
      apiUrl: env.VITE_API_URL,
      googleClientId: env.VITE_GOOGLE_CLIENT_ID,
    });
  }

  return {
    plugins: [react(), tailwindcss()],
  };
})

import { validateProductionConfig } from "./validateProductionConfig";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();
const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim();

if (import.meta.env.PROD) {
  validateProductionConfig({
    apiUrl: configuredApiUrl,
    googleClientId,
  });
}

export const API_URL = (
  configuredApiUrl || (import.meta.env.DEV ? "http://localhost:5000" : "")
).replace(/\/+$/, "");

export const GOOGLE_CLIENT_ID = googleClientId || "";

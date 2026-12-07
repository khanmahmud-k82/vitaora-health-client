export const validateProductionConfig = ({ apiUrl, googleClientId }) => {
  if (!apiUrl?.trim()) {
    throw new Error("VITE_API_URL must be set for a production build.");
  }
  if (!googleClientId?.trim() || googleClientId.startsWith("your_")) {
    throw new Error(
      "VITE_GOOGLE_CLIENT_ID must be set for a production build."
    );
  }

  let productionApiUrl;
  try {
    productionApiUrl = new URL(apiUrl.trim());
  } catch {
    throw new Error("VITE_API_URL must be an absolute HTTPS URL in production.");
  }

  if (
    productionApiUrl.protocol !== "https:" ||
    ["localhost", "127.0.0.1"].includes(productionApiUrl.hostname) ||
    productionApiUrl.username ||
    productionApiUrl.password ||
    productionApiUrl.pathname !== "/" ||
    productionApiUrl.search ||
    productionApiUrl.hash
  ) {
    throw new Error(
      "VITE_API_URL must be a public HTTPS API origin without a path in production."
    );
  }
};

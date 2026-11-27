const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const TOKEN_STORAGE_KEY = "access-token";

export const appConfig = Object.freeze({
  apiUrl,
});

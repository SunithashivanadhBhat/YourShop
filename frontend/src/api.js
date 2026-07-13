const DEFAULT_API_BASE_URL = process.env.REACT_APP_API_BASE_URL || "https://your-shop-nu.vercel.app";

export const API_BASE_URL = DEFAULT_API_BASE_URL.replace(/\/$/, "");

export function buildApiUrl(path) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${API_BASE_URL}${normalizedPath}`;
}

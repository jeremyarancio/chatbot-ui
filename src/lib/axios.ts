import axios from "axios";

// ---------------------------------------------------------------------------
// CSRF token cache
//
// The SAP BTP approuter rejects unsafe-method requests (POST/PUT/DELETE/PATCH)
// without a valid `x-csrf-token` header. We fetch a token once with a `Fetch`
// header and reuse it for the configured TTL.
// ---------------------------------------------------------------------------

const API_BASE_URL = "/api";
const CSRF_TOKEN_URL = `${API_BASE_URL}/token`;
const CSRF_TTL_MS = 60_000;
const UNSAFE_METHODS = new Set(["post", "put", "delete", "patch"]);

// Bare axios instance for the token handshake — no interceptors, so it can't
// recurse into itself or pick up the CSRF header logic below.
const csrfClient = axios.create({
  withCredentials: true,
  headers: { "x-csrf-token": "Fetch" },
});

let cachedCsrfToken: Promise<string> | null = null;

export const fetchCsrfToken = (): Promise<string> => {
  if (!cachedCsrfToken) {
    cachedCsrfToken = csrfClient
      .get(CSRF_TOKEN_URL)
      .then((res) => String(res.headers["x-csrf-token"] ?? ""))
      .catch(() => "");
    setTimeout(() => {
      cachedCsrfToken = null;
    }, CSRF_TTL_MS);
  }
  return cachedCsrfToken;
};

export const invalidateCsrfToken = () => {
  cachedCsrfToken = null;
};

export const apiClient = axios.create({
  baseURL: API_BASE_URL, // Vite proxy in dev; central approuter in BTP
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use(async (config) => {
  const method = config.method?.toLowerCase();
  if (method && UNSAFE_METHODS.has(method)) {
    const token = await fetchCsrfToken();
    if (token) {
      config.headers.set("x-csrf-token", token);
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Approuter signals an expired/invalid token with 403 + `x-csrf-token: Required`.
    // Drop the cache so the next request fetches a fresh one.
    if (
      error.response?.status === 403 &&
      String(error.response.headers?.["x-csrf-token"] ?? "").toLowerCase() ===
        "required"
    ) {
      invalidateCsrfToken();
    }
    return Promise.reject(error);
  },
);

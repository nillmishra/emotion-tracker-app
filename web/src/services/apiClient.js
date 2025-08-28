import ky from "ky";
import { useAuthStore } from "../store/auth.js";
import { mockRequest } from "./mock.js";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";
const USE_MOCK = import.meta.env.VITE_MOCK === "1";

const real = ky.create({
  prefixUrl: API_BASE,
  hooks: {
    beforeRequest: [
      (req) => {
        const token = useAuthStore.getState().token;
        if (token) req.headers.set("Authorization", `Bearer ${token}`);
      }
    ]
  }
});

function wrap(method, path, opts = {}) {
  if (USE_MOCK) {
    return {
      json: async () => await mockRequest(method, path, opts.json)
    };
  }
  const lower = method.toLowerCase();
  const resp = real[lower](path, opts);
  return {
    json: async () => await resp.json()
  };
}

export const api = {
  get: (path, opts) => wrap("GET", path, opts),
  post: (path, opts) => wrap("POST", path, opts),
  put: (path, opts) => wrap("PUT", path, opts),
  delete: (path, opts) => wrap("DELETE", path, opts)
};
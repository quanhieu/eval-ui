/**
 * Where the registry JSON is served. Set NEXT_PUBLIC_REGISTRY_URL at build time
 * (the GitHub Pages workflow sets it to https://<owner>.github.io/<repo>).
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const REGISTRY_URL = (process.env.NEXT_PUBLIC_REGISTRY_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const reg = (name: string) => `${REGISTRY_URL}/r/${name}.json`;
export const fill = (s: string) => s.replaceAll("{{REG}}", REGISTRY_URL).replaceAll("{{BASE}}", BASE_PATH);

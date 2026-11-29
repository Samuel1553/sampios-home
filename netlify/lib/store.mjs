// Storage: Netlify Blobs on the live site, an in-memory copy in tests.
import { getStore } from "@netlify/blobs";

function memoryStore(name) {
  const all = (globalThis.__MEM_STORES ||= {});
  const m = (all[name] ||= new Map());
  return {
    async get(key, opts = {}) {
      if (!m.has(key)) return null;
      const { data } = m.get(key);
      if (opts.type === "json") return JSON.parse(typeof data === "string" ? data : Buffer.from(data).toString());
      if (opts.type === "arrayBuffer") return typeof data === "string" ? new TextEncoder().encode(data).buffer : data;
      return typeof data === "string" ? data : Buffer.from(data).toString();
    },
    async getWithMetadata(key, opts = {}) {
      if (!m.has(key)) return null;
      return { data: await this.get(key, opts), metadata: m.get(key).metadata || {} };
    },
    async set(key, data, opts = {}) {
      m.set(key, { data, metadata: opts.metadata || {} });
    },
    async setJSON(key, value, opts = {}) {
      m.set(key, { data: JSON.stringify(value), metadata: opts.metadata || {} });
    },
    async delete(key) {
      m.delete(key);
    },
    async list({ prefix = "" } = {}) {
      return { blobs: [...m.keys()].filter((k) => k.startsWith(prefix)).map((key) => ({ key })) };
    },
  };
}

export function store(name) {
  if (globalThis.__MEM_STORES) return memoryStore(name);
  return getStore({ name, consistency: "strong" });
}

// Small counter (views, clicks, rate limits). Good enough for a small site.
export async function bump(storeName, key, by = 1) {
  const s = store(storeName);
  const now = Number((await s.get(key)) || 0) + by;
  await s.set(key, String(now));
  return now;
}

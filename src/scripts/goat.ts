// Reads public counts from GoatCounter, the blog's cookie-free visitor stats.
// GoatCounter only answers once "Allow adding visitor counts on your website" is ticked in its settings;
// until then every count comes back as null and the page simply doesn't show one.

declare global {
  interface Window {
    goatcounter?: { count?: (vars: { path: string; title?: string; event?: boolean }) => void };
  }
}

const cache = new Map<string, Promise<number | null>>();

export function fetchCount(site: string, path: string): Promise<number | null> {
  const key = `${site}|${path}`;
  if (!cache.has(key)) {
    cache.set(
      key,
      fetch(`${site.replace(/\/$/, '')}/counter/${encodeURIComponent(path)}.json`)
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          if (!j || j.count == null) return null;
          const n = Number(String(j.count).replace(/[^\d]/g, ''));
          return Number.isFinite(n) ? n : null;
        })
        .catch(() => null),
    );
  }
  return cache.get(key)!;
}

/** Records an event (a vote) with GoatCounter. Returns false when the counter script isn't there, e.g. blocked. */
export function countEvent(path: string, title: string): boolean {
  const gc = window.goatcounter;
  if (!gc?.count) return false;
  try {
    gc.count({ path, title, event: true });
    return true;
  } catch {
    return false;
  }
}

export const plural = (n: number, one: string, many: string) => `${n.toLocaleString('en-GB')} ${n === 1 ? one : many}`;

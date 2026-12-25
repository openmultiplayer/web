// The order of the server list the reader last looked at (with their search,
// filters and sort), so a server's page can step to the previous and next one.
// Kept for the browser tab only. Storage can be unavailable, so every access is guarded.
export type ServerStep = { ip: string; hn: string };

const KEY = "omp.serverOrder";

export const saveServerOrder = (servers: ServerStep[]): void => {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(servers.map(({ ip, hn }) => [ip, hn])));
  } catch {
    // Private mode or storage full: previous/next falls back to the default order.
  }
};

export const loadServerOrder = (): ServerStep[] | undefined => {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return undefined;
    const rows = JSON.parse(raw) as [string, string][];
    return Array.isArray(rows) ? rows.map(([ip, hn]) => ({ ip, hn })) : undefined;
  } catch {
    return undefined;
  }
};

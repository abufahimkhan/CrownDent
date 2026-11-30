const configuredOrigin = (import.meta.env.VITE_API_ORIGIN || '').replace(/\/+$/, '');

export function apiFetch(path: string, options?: RequestInit): Promise<Response> {
  const url = configuredOrigin && path.startsWith('/api/')
    ? `${configuredOrigin}${path}`
    : path;
  return fetch(url, options);
}

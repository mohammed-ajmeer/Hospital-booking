// API helper — uses REACT_APP_API_BASE when provided, otherwise returns mock responses
const BASE = process.env.REACT_APP_API_BASE || '';

async function request(method, path, body) {
  if (BASE) {
    const url = `${BASE.replace(/\/+$/,'')}/${path.replace(/^\/+/, '')}`;
    const opts = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch(url, opts);
    if (!res.ok) throw new Error(`API ${method} ${path} failed: ${res.status} ${res.statusText}`);
    return res.json().catch(() => null);
  }

  // Offline/mock mode
  console.warn('API offline: returning mock response for', method, path);
  // Provide sensible defaults; components can detect shape
  if (method === 'GET') return { success: true, data: null };
  return { success: true, data: null };
}

const api = {
  get: async (path) => request('GET', path),
  post: async (path, body) => request('POST', path, body),
};

export default api;

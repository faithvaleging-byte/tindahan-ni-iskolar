const BASE = "http://localhost:5000/api";

function getToken() {
  return (
    localStorage.getItem("adminToken") || 
    localStorage.getItem("token")         
  );
}

async function request(path, opts = {}) {
  const headers = {};

  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  if (opts.body && !(opts.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(opts.body);
  }

  const res = await fetch(`${BASE}${path}`, {
    ...opts,
    headers,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {}

  if (!res.ok) {
    console.error("API ERROR:", data);
    throw new Error(data?.message || "API Error");
  }

  return data;
}

export const api = {
  get: (path) => request(path, { method: "GET" }),
  post: (path, body) => request(path, { method: "POST", body }),
  put: (path, body) => request(path, { method: "PUT", body }),
  del: (path) => request(path, { method: "DELETE" }),
};

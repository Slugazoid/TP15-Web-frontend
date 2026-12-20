// src/lib/api.ts
const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export async function getHealth(): Promise<{ status: string; time: string }> {
  const res = await fetch(`${API_URL}/health`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export { API_URL };

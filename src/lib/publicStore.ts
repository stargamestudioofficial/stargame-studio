// Shared public backend sync for Posts, Announcements, and Site Banner.
// When VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are configured in Vercel,
// every post and announcement created by the admin/team is stored centrally and
// displayed publicly to ALL visitors on every device and browser.
// Without those env vars, the app gracefully falls back to browser localStorage.

const env = (typeof import.meta !== "undefined" ? (import.meta as any).env : {}) || {};
const SUPABASE_URL: string = (env.VITE_SUPABASE_URL || "").replace(/\/+$/, "");
const SUPABASE_ANON_KEY: string = env.VITE_SUPABASE_ANON_KEY || "";

export function isPublicStoreConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

function headers(extra?: Record<string, string>) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

export async function fetchPublicRows<T>(table: string, orderCol = "created_at"): Promise<T[] | null> {
  if (!isPublicStoreConfigured()) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=payload&order=${orderCol}.desc`, {
      headers: headers(),
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{ payload: T }>;
    return rows.map((r) => r.payload).filter(Boolean);
  } catch {
    return null;
  }
}

export async function upsertPublicRow<T extends { id: string; createdAt?: string }>(
  table: string,
  row: T,
): Promise<boolean> {
  if (!isPublicStoreConfigured()) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: "POST",
      headers: headers({ Prefer: "resolution=merge-duplicates" }),
      body: JSON.stringify({
        id: row.id,
        payload: row,
        created_at: row.createdAt || new Date().toISOString(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function deletePublicRow(table: string, id: string): Promise<boolean> {
  if (!isPublicStoreConfigured()) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: headers(),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchPublicBanner<T>(): Promise<T | null> {
  if (!isPublicStoreConfigured()) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/sg_site_banner?id=eq.main&select=payload`, {
      headers: headers(),
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as Array<{ payload: T }>;
    return rows[0]?.payload ?? null;
  } catch {
    return null;
  }
}

export async function upsertPublicBanner<T>(banner: T): Promise<boolean> {
  if (!isPublicStoreConfigured()) return false;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/sg_site_banner`, {
      method: "POST",
      headers: headers({ Prefer: "resolution=merge-duplicates" }),
      body: JSON.stringify({
        id: "main",
        payload: banner,
        updated_at: new Date().toISOString(),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

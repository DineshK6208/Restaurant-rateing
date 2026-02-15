const API_BASE = "http://localhost:3001/api";

// ── Types ───────────────────────────────────────────────────────────────────

export interface ApiKey {
    id: string;
    key: string;
    name: string;
    createdAt: string;
}

// ── API Functions ───────────────────────────────────────────────────────────

/** Fetch all API keys. */
export async function getApiKeys(): Promise<ApiKey[]> {
    const res = await fetch(`${API_BASE}/keys/`);
    if (!res.ok) throw new Error("Failed to fetch API keys");
    return res.json();
}

/** Generate a new API key. */
export async function createApiKey(
    name: string
): Promise<ApiKey> {
    const res = await fetch(`${API_BASE}/keys/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() || "Untitled Key" }),
    });
    if (!res.ok) throw new Error("Failed to create API key");
    return res.json();
}

/** Revoke (delete) an API key. */
export async function revokeApiKey(
    id: string
): Promise<{ message: string }> {
    const res = await fetch(`${API_BASE}/keys/${id}/`, {
        method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to revoke API key");
    return res.json();
}

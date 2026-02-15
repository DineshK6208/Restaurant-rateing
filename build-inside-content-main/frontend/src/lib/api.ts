const API_BASE_URL = "http://localhost:3001/api";

export async function apiFetch(path: string, options: RequestInit = {}) {
    // Try auth token first, then fall back to API key
    const authToken = localStorage.getItem("restaurant-rater-auth-token");
    const apiKey = localStorage.getItem("restaurant-rater-active-key");

    const headers: Record<string, string> = {
        "Content-Type": "application/json",
        ...(options.headers as Record<string, string> || {}),
    };

    if (authToken) {
        headers["Authorization"] = `Token ${authToken}`;
    } else if (apiKey) {
        headers["Authorization"] = `Bearer ${apiKey}`;
    }

    const res = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers,
    });

    if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || `API error: ${res.status}`);
    }

    return res.json();
}

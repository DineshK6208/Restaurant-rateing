const API_BASE = "http://localhost:3001/api";

export interface AuthUser {
    id: number;
    username: string;
    email: string;
    date_joined: string;
}

export interface AuthResponse {
    token: string;
    user: AuthUser;
}

/** Register a new user. Returns token + user. */
export async function registerUser(
    username: string,
    email: string,
    password: string
): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/auth/register/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
    });

    const data = await res.json();
    if (!res.ok) {
        // Flatten DRF validation errors
        const msg =
            data.message ||
            data.username?.[0] ||
            data.password?.[0] ||
            data.email?.[0] ||
            "Registration failed";
        throw new Error(msg);
    }
    return data;
}

/** Login with username + password. Returns token + user. */
export async function loginUser(
    username: string,
    password: string
): Promise<AuthResponse> {
    const res = await fetch(`${API_BASE}/auth/login/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.message || "Login failed");
    }
    return data;
}

/** Logout — deletes the token on the server. */
export async function logoutUser(token: string): Promise<void> {
    await fetch(`${API_BASE}/auth/logout/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
        },
    });
}

/** Get current user profile from token. */
export async function getProfile(
    token: string
): Promise<{ user: AuthUser }> {
    const res = await fetch(`${API_BASE}/auth/profile/`, {
        headers: { Authorization: `Token ${token}` },
    });

    if (!res.ok) throw new Error("Session expired");
    return res.json();
}

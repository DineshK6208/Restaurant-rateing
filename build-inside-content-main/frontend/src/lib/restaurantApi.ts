import { apiFetch } from "./api";

// ── Types ───────────────────────────────────────────────────────────────────

export interface Restaurant {
    id: string;
    name: string;
    cuisine: string;
    location: string;
    ratings: number[];
    averageRating: number;
}

export interface CreateRestaurantInput {
    name: string;
    cuisine: string;
    location: string;
}

export interface UpdateRestaurantInput {
    name?: string;
    cuisine?: string;
    location?: string;
}

// ── API Functions ───────────────────────────────────────────────────────────

/** Fetch all restaurants with their ratings and average rating. */
export async function getRestaurants(): Promise<Restaurant[]> {
    return apiFetch("/restaurants/");
}

/** Fetch a single restaurant by its ID. */
export async function getRestaurant(id: string): Promise<Restaurant> {
    return apiFetch(`/restaurants/${id}/`);
}

/** Create a new restaurant. */
export async function createRestaurant(
    data: CreateRestaurantInput
): Promise<Restaurant> {
    return apiFetch("/restaurants/", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

/** Submit a rating (0–5) for a restaurant. */
export async function rateRestaurant(
    id: string,
    rating: number
): Promise<Restaurant> {
    return apiFetch(`/restaurants/${id}/rate/`, {
        method: "POST",
        body: JSON.stringify({ rating }),
    });
}

/** Update restaurant details (partial update). */
export async function updateRestaurant(
    id: string,
    data: UpdateRestaurantInput
): Promise<Restaurant> {
    return apiFetch(`/restaurants/${id}/`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
}

/** Delete a restaurant by its ID. */
export async function deleteRestaurant(
    id: string
): Promise<{ message: string }> {
    return apiFetch(`/restaurants/${id}/`, {
        method: "DELETE",
    });
}

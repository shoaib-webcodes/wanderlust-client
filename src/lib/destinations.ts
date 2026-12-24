/**
 * Destinations data layer: the API shape, the server-side fetch, and the
 * filter/sort options used by the destinations page.
 */

export type Destination = {
    _id: string;
    name: string;
    country: string;
    category: string;
    price: string | number;
    duration: string;
    departureDate: string;
    imageUrl: string;
    description: string;
    /** Optional: destinations created before this field may not have one. */
    highlights?: string[];
    rating?: number;
};

export const API_BASE = "http://localhost:8000";
export const DESTINATIONS_ENDPOINT = `${API_BASE}/destinations`;

/** Mongo ObjectIds are 24 hex chars; anything else can never resolve. */
const OBJECT_ID_PATTERN = /^[0-9a-f]{24}$/i;

export const destinationCategories = [
    { value: "beach", label: "Beach" },
    { value: "mountain", label: "Mountain" },
    { value: "city", label: "City" },
    { value: "adventure", label: "Adventure" },
    { value: "cultural", label: "Cultural" },
    { value: "wildlife", label: "Wildlife" },
    { value: "desert", label: "Desert" },
    { value: "cruise", label: "Cruise" },
] as const;

export const priceRangeOptions = [
    { value: "all", label: "All Prices", min: 0, max: Number.POSITIVE_INFINITY },
    { value: "budget", label: "Under $2,000", min: 0, max: 2000 },
    { value: "standard", label: "$2,000 - $3,999", min: 2000, max: 4000 },
    { value: "premium", label: "$4,000 - $6,999", min: 4000, max: 7000 },
    { value: "luxury", label: "$7,000 & above", min: 7000, max: Number.POSITIVE_INFINITY },
];

export const sortOptions = [
    { value: "newest", label: "Newest First" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "name-asc", label: "Name: A to Z" },
    { value: "rating-desc", label: "Rating: High to Low" },
] as const;

/**
 * Image URLs are typed in by hand, so they occasionally pick up stray quotes
 * or whitespace that would make `next/image` request a broken source.
 */
export function normalizeImageUrl(url: string): string {
    return url.trim().replace(/^['"]+|['"]+$/g, "");
}

/**
 * Reads the list of destinations from the API. Runs on the server so the page
 * ships HTML that already contains the data.
 */
export async function fetchDestinations(): Promise<Destination[]> {
    const response = await fetch(DESTINATIONS_ENDPOINT, { cache: "no-store" });

    if (!response.ok) {
        throw new Error(`Destinations request failed with status ${response.status}`);
    }

    const payload: unknown = await response.json();

    if (!Array.isArray(payload)) {
        throw new Error("Destinations API returned an unexpected payload");
    }

    return payload as Destination[];
}

/**
 * Reads one destination from the API. Returns `null` when the id can never
 * match (not an ObjectId) or the API has no record for it, so callers can
 * tell "missing" apart from "the API is down".
 */
export async function fetchDestination(id: string): Promise<Destination | null> {
    if (!OBJECT_ID_PATTERN.test(id)) {
        return null;
    }

    const response = await fetch(`${API_BASE}/destination/${id}`, { cache: "no-store" });

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`Destination request failed with status ${response.status}`);
    }

    // Express answers with an empty body when the record doesn't exist.
    const payload: unknown = await response.json().catch(() => null);

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
        return null;
    }

    return payload as Destination;
}

/**
 * The single-destination endpoint doesn't derive a rating the way the list
 * endpoint does, so this reuses that same id-based fallback to keep the
 * details page consistent with the card the visitor clicked through from.
 */
export function resolveRating(destination: Destination): number | null {
    if (typeof destination.rating === "number") {
        return destination.rating;
    }

    const text = String(destination._id);
    let hash = 0;
    for (let i = 0; i < text.length; i += 1) {
        hash = (hash * 31 + text.charCodeAt(i)) | 0;
    }

    return Math.round((4 + (Math.abs(hash) % 11) / 10) * 10) / 10;
}

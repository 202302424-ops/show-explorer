import { safeFetch } from "../utils/safeFetch.js";

const BASE_URL = "https://api.tvmaze.com";

export async function searchShows(query) {
    const result = await safeFetch(
        `${BASE_URL}/search/shows?q=${encodeURIComponent(query)}`
    );

    if (!result.success) {
        return result;
    }

    return result;
}
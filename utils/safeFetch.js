import { Result } from "./result.js";

export async function safeFetch(url) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            return Result.failure(
                `Request failed with status ${response.status}`
            );
        }

        const data = await response.json();

        return Result.success(data);
    } catch (error) {
        return Result.failure(
            "Network error. Please check your internet connection."
        );
    }
}
import { Result } from "./result.js";

export async function safeFetch(url) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            if (response.status === 404) {
                return Result.failure(
                    "The requested resource was not found."
                );
            }

            if (response.status >= 500) {
                return Result.failure(
                    "The server is currently unavailable. Please try again later."
                );
            }

            return Result.failure(
                `Request failed with status ${response.status}.`
            );
        }

        const data = await response.json();

        return Result.success(data);
    } catch (error) {
        return Result.failure(
            "Unable to connect to the server. Please check your internet connection."
        );
    }
}
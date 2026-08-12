export function getShowRating(show) {
    return show.rating?.average ?? "N/A";
}

export function getShowGenres(show) {
    if (!show.genres || show.genres.length === 0) {
        return "Unknown";
    }

    return show.genres.join(", ");
}

export function getShowYear(show) {
    if (!show.premiered) {
        return "Unknown";
    }

    return new Date(show.premiered).getFullYear();
}

export function cleanSummary(summary) {
    if (!summary) {
        return "No description available.";
    }

    return summary.replace(/<[^>]*>/g, "");
}
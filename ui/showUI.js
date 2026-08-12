import {
    getShowRating,
    getShowGenres,
    getShowYear,
    cleanSummary
} from "../logic/showRules.js";

const showsContainer = document.querySelector("#showsContainer");
const errorMessage = document.querySelector("#errorMessage");
const loadingMessage = document.querySelector("#loadingMessage");

export function showLoading() {
    loadingMessage.style.display = "block";
    errorMessage.textContent = "";
}

export function hideLoading() {
    loadingMessage.style.display = "none";
}

export function showError(message) {
    errorMessage.textContent = message;
}

export function clearShows() {
    showsContainer.innerHTML = "";
}

export function showShows(shows) {
    clearShows();
    showError("");

    if (shows.length === 0) {
        showError("No TV shows found.");
        return;
    }

    shows.forEach((showResult) => {
        const show = showResult.show;

        const card = document.createElement("article");
        card.classList.add("show-card");

        const image = document.createElement("img");

        image.src =
            show.image?.medium ||
            "https://via.placeholder.com/220x300";

        image.alt = show.name;

        const info = document.createElement("div");
        info.classList.add("show-info");

        const title = document.createElement("h2");
        title.textContent = show.name;

        const rating = document.createElement("p");
        rating.textContent = `⭐ Rating: ${getShowRating(show)}`;

        const genres = document.createElement("p");
        genres.textContent = `🎭 Genres: ${getShowGenres(show)}`;

        const year = document.createElement("p");
        year.textContent = `📅 Year: ${getShowYear(show)}`;

        const summary = document.createElement("p");
        summary.textContent = cleanSummary(show.summary);

        info.append(title, rating, genres, year, summary);
        card.append(image, info);
        showsContainer.append(card);
    });
}
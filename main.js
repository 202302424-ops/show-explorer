import { searchShows } from "./data/showApi.js";

import {
    showLoading,
    hideLoading,
    showError,
    showShows
} from "./ui/showUI.js";

const searchForm = document.querySelector("#searchForm");
const searchInput = document.querySelector("#searchInput");

searchForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const query = searchInput.value.trim();

    if (!query) {
        showError("Please enter a TV show name.");
        return;
    }

    showLoading();

    const result = await searchShows(query);

    hideLoading();

    if (!result.success) {
        showError(result.error);
        return;
    }

    showShows(result.data);
});
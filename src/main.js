import "../node_modules/bootstrap/dist/js/bootstrap.bundle.min";
import { form, searchInput } from "./elements/elements.js";
import { fetchData } from "./api/omdb.js";
import { displayUserMessage, icons, messages, setBrandLogo, setPageLoaderVisibility } from "./ui/ui.js";
import { clearContent } from "./utils/cleaner.js";
import { isInputEmpty } from "./utils/validator.js";
import { displayMedia } from "./components/mediaGrid.js";
import { loadTheme } from "./components/themeToggle.js";
import { renderDropdown } from "./components/dropdown.js";

// ! O CSS está importado diretamente no HTML para evitar flickering durante o carregamento
//import "./style/style.css";

document.addEventListener("DOMContentLoaded", () => {
    loadTheme();
    setBrandLogo();
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearContent.grid();

    const title = searchInput.value.trim();

    if (isInputEmpty(title)) return;

    setPageLoaderVisibility(true);

    const results = await fetchData(`s=${title}`);

    if (results && results.errorMessage === "Unauthorized") {
        displayUserMessage(icons.sentimentSad, messages.error, results.errorMessage);
        setPageLoaderVisibility(false);
        return;
    }

    if (results && results.errorMessage === "Movie not found!") {
        displayUserMessage(icons.movieOff, messages.notFound, results.errorMessage);
        setPageLoaderVisibility(false);
        return;
    }

    displayMedia(results.Search);
    clearContent.dropdown();
    setPageLoaderVisibility(false);
});

searchInput.addEventListener("input", (event) => {
    const title = event.target.value.trim();

    if (isInputEmpty(title) || title.length < 3) {
        clearContent.dropdown();
        return;
    }

    renderDropdown(title);
});

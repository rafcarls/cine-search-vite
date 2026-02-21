import { searchInput, dropdownMenu } from "../elements/elements.js";
import { fetchData } from "../api/omdb.js";
import { getPoster, icons } from "../ui/ui.js";
import { clearContent } from "../utils/cleaner.js";
import { displayDetails } from "./modal.js";

/**
 * Renderiza sugestões no dropdown conforme o valor digitado.
 * @async
 * @param {string} title - Título da mídia a ser pesquisada.
 * @returns {Promise<void>}
 */
export const renderDropdown = async (title) => {
    clearContent.dropdown();

    const results = await fetchData(`s=${title}`);

    if (!results || (results && results.errorMessage === "Too many results.")) {
        clearContent.dropdown();
        return;
    }

    if (results.Search === undefined || results.Search.length === 0) return;

    await createDropdownItem(results.Search);

    if (!searchInput.hasAttribute("data-bs-toggle")) searchInput.setAttribute("data-bs-toggle", "dropdown");

    new bootstrap.Dropdown(dropdownMenu).show();

    dropdownMenu.scrollTop = 0;
};

/**
 * Cria e insere itens no dropdown a partir das mídias obtidas.
 * @async
 * @param {Array} mediaList - Lista de objetos com dados das mídias.
 */
export const createDropdownItem = async (mediaList) => {
    const fragment = document.createDocumentFragment();

    for (const media of mediaList) {
        const { Title, Year, Poster, imdbID } = media;

        const li = document.createElement("li");
        li.dataset.id = imdbID;
        li.addEventListener("click", () => selectDropdownItem(li));

        const posterHTML = await getPoster(Poster, Title, icons.theaters);

        li.innerHTML = `
            <a class="dropdown-item d-flex align-items-center gap-2 text-wrap" href="#">
                ${posterHTML}${Title} (${Year})
            </a>
        `;

        fragment.appendChild(li);
    }

    dropdownMenu.appendChild(fragment);
};

/**
 * Seleciona um item do dropdown e exibe seus detalhes.
 * @param {HTMLElement} item - Item selecionado.
 */
const selectDropdownItem = (item) => {
    displayDetails(item.dataset.id);
    clearContent.dropdown();
};

import { mediaGrid } from "../elements/elements.js";
import { getPoster, icons } from "../ui/ui.js";
import { clearContent } from "../utils/cleaner.js";
import { truncateString } from "../utils/formatter.js";
import { displayDetails } from "./modal.js";

/**
 * Exibe os resultados das mídias no grid.
 * @async
 * @param {Array} mediaList - Lista de mídias encontradas.
 * @returns {Promise<void>}
 */
export const displayMedia = async (mediaList) => {
    if (mediaGrid.classList.contains("center-screen")) {
        mediaGrid.classList.remove("center-screen");
    }

    clearContent.grid();

    const fragment = document.createDocumentFragment();

    for (const media of mediaList) {
        const card = await createMediaCard(media);
        fragment.appendChild(card);
    }

    mediaGrid.appendChild(fragment);
};

/**
 * Cria um card de mídia para exibir no grid de resultados.
 * @async
 * @param {Object} media - Dados da mídia.
 * @param {string} media.imdbID - ID da mídia no IMDb.
 * @param {string} media.Poster - URL do pôster da mídia.
 * @param {string} media.Title - Título da mídia.
 * @returns {HTMLElement} - Elemento `<div>` representando o card da mídia.
 */
export const createMediaCard = async ({ imdbID, Poster, Title }) => {
    const div = document.createElement("div");
    div.className = "card";

    const cardBody = document.createElement("div");
    cardBody.className = "card-body p-1 text-center";

    const posterWrapper = document.createElement("div");
    posterWrapper.className = "poster-wrapper";
    posterWrapper.onclick = () => displayDetails(imdbID);
    posterWrapper.innerHTML = await getPoster(Poster, Title, icons.theaters);

    cardBody.appendChild(posterWrapper);
    div.appendChild(cardBody);

    const cardFooter = document.createElement("div");
    cardFooter.className = "card-footer fw-bold";
    cardFooter.innerText = truncateString(Title, 26);
    div.appendChild(cardFooter);

    return div;
};

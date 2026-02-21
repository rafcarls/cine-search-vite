import { modal, modalHeader, modalBody, modalFooter } from "../elements/elements.js";
import { fetchData } from "../api/omdb.js";
import { displayUserMessage, getPoster, icons, messages, setPageLoaderVisibility } from "../ui/ui.js";
import { formatCurrency } from "../utils/formatter.js";

/**
 * Exibe os detalhes de uma mídia.
 * @async
 * @param {string} imdbID - ID da mídia no IMDb.
 * @returns {Promise<void>}
 */
export const displayDetails = async (imdbID) => {
    setPageLoaderVisibility(true);

    const result = await fetchData(`i=${imdbID}`);

    setPageLoaderVisibility(false);

    if (result && result.errorMessage === "Incorrect IMDb ID.") {
        displayUserMessage(icons.sentimentSad, messages.error, result.errorMessage);
        return;
    }

    renderModal(result);

    new bootstrap.Modal(modal).show();
};

/**
 * Renderiza os detalhes de uma mídia no modal.
 * @async
 * @param {Object} details - Detalhes da mídia a serem exibidos.
 * @param {string} details.Actors - Atores principais da mídia.
 * @param {string} details.Awards - Premiações da mídia.
 * @param {string} details.Director - Diretor da mídia.
 * @param {string} details.Genre - Gêneros da mídia.
 * @param {string} details.Language - Idioma da mídia.
 * @param {string} details.Plot - Sinopse da mídia.
 * @param {string} details.Poster - URL do pôster da mídia.
 * @param {string} details.Rated - Classificação indicativa da mídia.
 * @param {string} details.Released - Data de lançamento da mídia.
 * @param {string} details.Runtime - Duração da mídia.
 * @param {string} details.Title - Título da mídia.
 * @param {string} details.Type - Tipo de mídia (Filme, Série, etc.).
 * @param {string} details.Writer - Roteirista da mídia.
 * @param {string} details.Year - Ano de lançamento da mídia.
 * @param {string} details.imdbID - ID da mídia no IMDb.
 * @param {string} details.imdbRating - Classificação IMDb da mídia.
 * @param {string} details.BoxOffice - Receita de bilheteira da mídia.
 * @param {string} details.Country - País de origem da mídia.
 * @returns {void}
 */
export const renderModal = async (details) => {
    const {
        Actors,
        Awards,
        Director,
        Genre,
        Language,
        Plot,
        Poster,
        Rated,
        Released,
        Runtime,
        Title,
        Type,
        Writer,
        Year,
        imdbID,
        imdbRating,
        BoxOffice,
        Country,
    } = details;

    ["aria-labelledby", "aria-describedby"].forEach((aria) => modal.setAttribute(aria, imdbID));

    const genres = Genre.split(",")
        .map((genre) => `<span class="badge text-bg-warning me-1">${genre}</span>`)
        .join("");

    modalHeader.innerHTML = `
        <div class="w-100">
            <h1 class="fw-bold" id="${imdbID}">${Title}</h1>
            <p class="mb-0">
                ${Type.toUpperCase()} &bull; ${Year.endsWith("-") ? Year.replace("-", "") : Year} &bull; ${Rated}
            </p>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fechar modal"></button>
    `;

    const posterHTML = await getPoster(Poster, Title);

    modalBody.innerHTML = `
        <div class="d-flex align-items-center gap-3">
            <div class="${Poster !== "N/A" ? "d-flex justify-content-center align-items-center shadow" : "d-none"}">
                ${posterHTML}
            </div>
            <ul class="list-unstyled mb-0 w-100">
                <li class="mb-2"><strong>Rating</strong>: <i class="bi bi-star-fill"></i> ${imdbRating}/10</li>
                <li class="mb-2"><strong>Country</strong>: ${Country}</li>
                <li class="mb-2"><strong>Director</strong>: ${Director}</li>
                <li class="mb-2"><strong>Writer</strong>: ${Writer}</li>
                <li class="mb-2"><strong>Actors</strong>: ${Actors}</li>
                <li class="mb-2"><strong>Released</strong>: ${Released}</li>
                <li class="mb-2"><strong>Language</strong>: ${Language}</li>
                <li class="mb-2"><strong>Awards</strong>: ${Awards}</li>
                <li class="mb-2"><strong>Box Office</strong>: ${formatCurrency(BoxOffice)}</li>
                <li>${genres}</li>
            </ul>
        </div>
    `;

    modalFooter.innerHTML = `
        ${Plot !== "N/A" ? `<p class="mb-0">${Plot}</p>` : ""}
        <a class="fw-bold" href="http://imdb.com/title/${imdbID}" target="_blank">IMDb</a>
    `;
};

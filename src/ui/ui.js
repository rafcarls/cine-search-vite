import { brandLogo, mediaGrid, pageLoader } from "../elements/elements.js";
import popcornIcon from "../icons/popcorn.png";
import movieIcon from "../icons/movie.svg?raw";
import movieOffIcon from "../icons/movie_off.svg?raw";
import theatersIcon from "../icons/theaters.svg?raw";
import tvIcon from "../icons/tv.svg?raw";
import sentimentSadIcon from "../icons/sentiment_sad.svg?raw";
import { clearContent } from "../utils/cleaner.js";
import { isValidImage } from "../utils/validator.js";

/**
 * Conjunto de ícones SVG utilizados na interface, importados do Google Fonts Icons.
 * Fonte: https://fonts.google.com/icons
 * @constant
 * @type {{ movie: string, movieOff: string, theaters: string, tv: string, sentimentSad: string }}
 */
export const icons = {
    movie: movieIcon,
    movieOff: movieOffIcon,
    theaters: theatersIcon,
    tv: tvIcon,
    sentimentSad: sentimentSadIcon,
};

/**
 * Conjunto de mensagens padrão exibidas na interface da aplicação.
 * @constant
 * @type {{ error: string, notFound: string }}
 */
export const messages = {
    error: "Ocorreu um erro ao carregar os dados.",
    notFound: "Nenhum resultado encontrado.",
};

/**
 * Obtém o pôster de uma mídia.
 * @async
 * @param {string} poster - URL do pôster da mídia.
 * @param {string} title - Título da mídia, usado para o atributo `alt` da imagem.
 * @param {string} [icon=""] - Ícone SVG opcional exibido quando o pôster está indisponível.
 * @returns {Promise<string>} - String contendo um elemento `<img>` se o pôster estiver disponível, ou um SVG como placeholder caso contrário.
 */
export const getPoster = async (poster, title, icon = "") => {
    const isValid = poster !== "N/A" && (await isValidImage(poster));

    if (isValid)
        return `<img class="img-fluid rounded poster" src="${poster}" alt="Poster de ${title}" loading="lazy" />`;
    return icon;
};

/**
 * Define a visibilidade do loader da página.
 * @param {boolean} isVisible - Se `true`, exibe o loader. Se `false`, oculta o loader.
 * @returns {void}
 */
export const setPageLoaderVisibility = (isVisible) => {
    if (!pageLoader) return;
    pageLoader.classList.toggle("d-none", !isVisible);
    pageLoader.classList.toggle("d-flex", isVisible);
};

/**
 * Exibe uma mensagem para o usuário.
 * @param {string} icon - Ícone a ser exibido.
 * @param {string} message - Mensagem a ser exibida.
 * @param {string} [error] - Mensagem de erro opcional.
 * @returns {void}
 */
export const displayUserMessage = (icon, message, error) => {
    clearContent.modal();

    const dFlex = "d-flex justify-content-center align-items-center";

    const div = document.createElement("div");
    div.className = `alert alert-dark ${dFlex} m-0 p-4 rounded-pill`;

    const ul = document.createElement("ul");
    ul.className = "list-unstyled mb-0";

    ul.innerHTML = `
        <li class="${dFlex} gap-2">${icon} ${message}</li>
        <li><small class="text-danger">(${error})</small></li>
    `;

    div.appendChild(ul);
    div.role = "alert";

    mediaGrid.classList.add("center-screen");
    mediaGrid.appendChild(div);
};

/**
 * Define a imagem e o texto alternativo do logotipo da navbar.
 * @returns {void}
 */
export const setBrandLogo = () => {
    if (!brandLogo) return;
    brandLogo.src = popcornIcon;
    brandLogo.alt = "Balde de pipoca";
};

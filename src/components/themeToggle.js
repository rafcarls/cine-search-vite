import { themeButton } from "../elements/elements.js";

/**
 * Alterna o tema entre claro e escuro.
 * @returns {void}
 */
export const toggleTheme = () => {
    const html = document.documentElement;
    const isDark = html.dataset.bsTheme === "dark";
    const bsTheme = isDark ? "light" : "dark";

    html.dataset.bsTheme = bsTheme;

    saveTheme(bsTheme);
    updateThemeIcon(bsTheme);
};

/**
 * Salva o tema selecionado no localStorage.
 * @param {string} theme - O nome do tema a ser salvo (ex: "light", "dark").
 * @returns {void}
 */
export const saveTheme = (theme) => localStorage.setItem("bsTheme", theme);

/**
 * Carrega o tema salvo no localStorage.
 * @returns {void}
 */
export const loadTheme = () => {
    const bsTheme = localStorage.getItem("bsTheme") || "dark";
    document.documentElement.dataset.bsTheme = bsTheme;
    updateThemeIcon(bsTheme);
};

/**
 * Atualiza o ícone do botão de tema.
 * @param {string} theme - Tema atual ("dark" ou "light").
 * @returns {void}
 */
export const updateThemeIcon = (theme) => {
    const isDark = theme === "dark";
    const icon = themeButton.firstElementChild;
    icon.className = isDark ? "bi-moon-fill" : "bi-brightness-high-fill";
};

themeButton.addEventListener("click", toggleTheme);

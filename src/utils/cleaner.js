import {
    mediaGrid,
    modal,
    modalHeader,
    modalBody,
    modalFooter,
    searchInput,
    dropdownMenu,
} from "../elements/elements.js";

/**
 * Limpa o conteúdo do grid, do modal e do dropdown.
 * @returns {void}
 */
export const clearContent = {
    grid: () => (mediaGrid.innerHTML = ""),

    modal: () => {
        ["aria-labelledby", "aria-describedby"].forEach((aria) => modal.removeAttribute(aria));
        [modalHeader, modalBody, modalFooter].forEach((el) => (el.innerHTML = ""));
    },

    dropdown: () => {
        searchInput.removeAttribute("data-bs-toggle");
        dropdownMenu.innerHTML = "";
        if (dropdownMenu.classList.contains("show")) new bootstrap.Dropdown(dropdownMenu).hide();
    },
};

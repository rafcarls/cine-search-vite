/**
 * Verifica se um valor é vazio.
 * @param {string} value - O valor a ser verificado.
 * @returns {boolean} - Retorna true se o valor estiver vazio, caso contrário, false.
 */
export const isInputEmpty = (value) => value === "";

/**
 * Verifica se uma URL de imagem é válida.
 * @param {string} url - URL da imagem a ser verificada.
 * @returns {Promise<boolean>} - `true` se a imagem carregar com sucesso, `false` se falhar.
 */
export const isValidImage = async (url) => {
    return new Promise((resolve) => {
        const image = new Image();
        image.onload = () => resolve(true);
        image.onerror = () => resolve(false);
        image.src = url;
    });
};

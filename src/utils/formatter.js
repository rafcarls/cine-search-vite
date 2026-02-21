/**
 * Extrai apenas os números de uma string.
 * @param {string} value - O valor de entrada.
 * @returns {string} - A string contendo apenas números, ou "0" se vazia.
 */
export const extractNumbers = (value) => {
    const numbers = (value || "").replace(/\D/g, "");
    return numbers !== "" ? numbers : "0";
};

/**
 * Formata um valor numérico como moeda em dólares americanos (USD).
 * @param {string} value - O valor a ser formatado.
 * @returns {string} - O valor formatado como moeda.
 */
export const formatCurrency = (value) => {
    const numbers = extractNumbers(value);
    const numericValue = parseInt(numbers, 10) || 0;
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(numericValue);
};

/**
 * Trunca uma string para um comprimento especificado.
 * @param {string} str - A string a ser truncada.
 * @param {number} length - O comprimento máximo da string.
 * @returns {string} - A string truncada com "..." se necessário.
 */
export const truncateString = (str, length) => {
    if (str.length > length) return str.substring(0, length) + "...";
    return str;
};

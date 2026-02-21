/**
 * Configurações da OMDb API.
 * @constant {Object} api
 * @property {string} baseUrl - URL base da API OMDb.
 * @property {string} apiKey - Chave de acesso à API.
 */
const api = {
    baseUrl: "http://www.omdbapi.com",
    apiKey: import.meta.env.VITE_OMDb_API_KEY,
};

/**
 * Realiza uma requisição para a API OMDb.
 * @async
 * @param {string} params - Parâmetros da requisição.
 * @returns {Promise<Object|null>} - Dados da API ou null em caso de erro.
 */
export const fetchData = async (params) => {
    try {
        const response = await fetch(`${api.baseUrl}/?${params}&apikey=${api.apiKey}`);

        if (!response.ok) throw new Error(response.statusText);

        const data = await response.json();

        if (data.Response === "False") throw new Error(data.Error);

        return data;
    } catch (error) {
        console.error(error);
        return { errorMessage: error.message };
    }
};

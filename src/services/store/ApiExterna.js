import axios from "axios";

// Criamos a instância usando a variável de ambiente do Vite
const fakeStoreApi = axios.create({
    baseURL : import.meta.env.VITE_FAKE_STORE_API_URL;
    headers: {
        "Content-Type" : "application/json",
    }
});

/**
 * INTERCEPTOR DE RESPOSTA
 * Útil para formatar os dados antes que cheguem ao componente
 * ou para capturar erros globais de APIs externas.
 */

fakeStoreApi.interceptors.response.use(
    (response) => {
     // Se a API retornar sucesso, já entregamos apenas o .data 
    // para não ter que digitar 'response.data' em todo lugar.
    return response.data;   
    },
    (error) => {
    // Tratamento de erros globais da API externa
    if (error.response) {
      console.error(`Erro na FakeStore (${error.response.status}):`, error.response.data);
    } else {
      console.error("Erro de conexão com a FakeStoreAPI");
    }
    
    return Promise.reject(error);
  }

);

export default fakeStoreApi;
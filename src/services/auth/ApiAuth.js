import axios from "axios";

// Criamos uma instância personalizada do Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API_URL,
  // ESSENCIAL: Permite o envio/recebimento de cookies em requisições cross-origin
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * INTERCEPTOR DE RESPOSTA
 * Este trecho intercepta todas as respostas que chegam do backend.
 * Se o backend retornar erro 401 (Não autorizado), tentaremos renovar o token automaticamente.
 */

api.interceptors.response.use(
  // Se a resposta for sucesso (2xx), apenas retorna ela normalmente
  (response) => {
    return response;
  },
  async (error) => {
    const originalRequest = error.config;
    // 1. Verificamos se o erro é 401 e se já não tentamos renovar esse token antes (para evitar loop infinito)
    if (
      error.response?.status === 401 && //O servidor disse "Sua chave de acesso (AccessToken) não vale mais".
      !originalRequest._retry /*Verifica se já tentamos renovar o token para essa 
      requisição específica. Isso evita que o app fique em um loop infinito tentando se 
      logar se o servidor estiver com problemas */ &&
      !originalRequest.url.includes("/auth/") // Bloqueia tentativas automáticas em qualquer rota de auth
      /**
       * Ele não tenta renovar o token se o próprio erro veio de uma rota de autenticação (como o login). Se você errou a senha, não faz sentido tentar um "refresh".
       */
    ) {
      //Se as condições acima forem atendidas, o interceptador faz o seguinte:
      originalRequest._retry = true; //Ele marca a requisição original com uma "etiqueta" dizendo: "Já tentei consertar isso uma vez"
      try {
        // 2. Chamamos a rota de refresh que criamos no backend
        // Note que usamos a própria instância 'api' ou um axios limpo
        await api.post("/auth/refresh"); //o navegador anexa o RefreshToken (o cookie HttpOnly) automaticamente aqui
        // 3. Se o refresh funcionou, o backend enviou um novo cookie de accessToken.
        // Agora repetimos a requisição original que tinha falhado.
        return api(originalRequest);
      } catch (refreshError) {
        // 4. Se o refresh também falhar (ex: refresh token expirou ou foi revogado)
        // Redirecionamos o usuário para o login ou limpamos o estado
        console.error("Sessão expirada. Redirecionando para login...");

        return Promise.reject(refreshError);
      }
    }
    // Se for qualquer outro erro, apenas repassa para o componente tratar
    return Promise.reject(error);
  },
);

export default api;

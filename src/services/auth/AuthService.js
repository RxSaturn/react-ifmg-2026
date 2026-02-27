import api from "./ApiLocal";

const AuthService = {
  // Envia usuário/senha e o backend responde com Cookies HttpOnly
  login: async (username, password) => {
    const response = await api.post("/auth/login", { username, password });
    return response.data;
  },

  // Tenta renovar o accessToken usando o refreshToken do Cookie
  refresh: async () => {
    const response = await api.post("/auth/refresh");
    return response.data;
  },

  // Limpa os cookies no backend e invalida a sessão
  logout: async () => {
    const response = await api.post("/auth/logout");
    return response.data;
  },
};

export default AuthService;

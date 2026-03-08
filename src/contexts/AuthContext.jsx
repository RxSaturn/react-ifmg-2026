import { createContext, useState, useEffect } from "react";
import AuthService from "../services/auth/AuthService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Dados do usuário (ex: nome, id)
  const [user, setUser] = useState(null);
  // Evita flash de tela de login
  const [loading, setLoading] = useState(true);

  // Ao carregar o app, tenta um "Silent Refresh" para ver se o usuário já estava logado
  useEffect(() => {
    const checkSession = async () => {
      try {
        // Tenta o refresh. Se não houver cookie, o axios joga o erro para o CATCH
        await AuthService.refresh();
        setUser({ loggedIn: true });
      } catch (err) {
        // ✅ SÓ desloga se o erro for 401 (Unauthorized)
        // Se for erro de rede ou 404 de outra API, não limpamos o user aqui!
        if (err.response?.status === 401) {
          setUser(null);
        }
        // Se for timeout do Render, mantemos user como null ou estado anterior,
        // mas garantimos que o loading termine.
      } finally {
        // ESTA LINHA É A MAIS IMPORTANTE:
        // Ela precisa rodar tanto no sucesso quanto no erro para sumir o "Carregando"
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const login = async (username, password) => {
    await AuthService.login(username, password);
    setUser({ username }); // Atualiza o estado global
  };

  const logout = async () => {
    try {
      // 1. Limpamos o estado PRIMEIRO.
      // Isso faz o ProtectedRoute redirecionar e desmontar componentes que usam a API.
      setUser(null);

      // 2. Avisamos o backend (opcional, já que o usuário já "saiu" no front)
      await AuthService.logout();
    } catch (err) {
      console.error("Erro ao limpar sessão no servidor");
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

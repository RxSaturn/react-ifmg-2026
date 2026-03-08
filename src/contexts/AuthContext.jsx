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
        await AuthService.refresh();
        setUser({ loggedIn: true });
      } catch (err) {
        // ✅ AJUSTE: Só desloga se o servidor explicitamente disser 401 ou 403.
        // Se for erro de rede (Render dormindo) ou outro erro, mantemos o estado anterior.
        if (
          err.response &&
          (err.response.status === 401 || err.response.status === 403)
        ) {
          setUser(null);
        } else {
          console.warn(
            "Falha na sessão, mas mantendo estado para evitar logout indevido.",
          );
          // Opcional: setUser(null) apenas se for estritamente necessário.
        }
      } finally {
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

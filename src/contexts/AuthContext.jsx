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
        // ✅ O SEGREDO ESTÁ AQUI:
        // Só definimos user como null se o backend responder explicitamente 401 ou 403.
        // Se for erro de rede, timeout ou 502 (Render acordando), NÃO limpamos o user.
        if (
          err.response &&
          (err.response.status === 401 || err.response.status === 403)
        ) {
          setUser(null);
        } else {
          // Erro de conexão/timeout: mantemos o user como está (null) mas não forçamos
          // o encerramento se o loading ainda puder ser útil.
          console.warn("Servidor ocupado ou erro de rede. Mantendo estado.");
        }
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

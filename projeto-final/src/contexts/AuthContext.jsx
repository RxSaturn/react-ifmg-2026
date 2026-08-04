import { createContext, useState, useEffect } from "react";
import AuthService from "../services/auth/AuthService";
import { useQueryClient } from "@tanstack/react-query";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  // Dados do usuário (ex: nome, id)
  const [user, setUser] = useState(undefined); //Alterado
  // Evita flash de tela de login
  const [loading, setLoading] = useState(true);

  // Ao carregar o app, tenta um "Silent Refresh" para ver se o usuário já estava logado
  useEffect(() => {
    const checkSession = async () => {
      try {
        // Tenta o refresh. Se não houver cookie, o axios joga o erro para o CATCH
        const response = await AuthService.refresh(); //Alterado
        setUser({ loggedIn: true, ...response.data });
      } catch (err) {
        // O erro 401 do console cai aqui.
        // É essencial setar o usuário como null para sair do estado de espera
        // No catch, só viramos null se for 401 ou 403 (certeza de deslogado)
        if (err.response?.status === 401 || err.response?.status === 403) {
          setUser(null);
        } else {
          // Se o Render der 404 (como no seu console) ou erro de rede,
          // definimos como null para liberar o loading, mas o erro de rota precisa ser corrigido.
          setUser(null);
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

  const queryClient = useQueryClient();

  const logout = async () => {
    try {
      // 1. Limpamos o estado PRIMEIRO.
      // Isso faz o ProtectedRoute redirecionar e desmontar componentes que usam a API.
      setUser(null);
      queryClient.clear();
      // 2. Avisamos o backend (opcional, já que o usuário já "saiu" no front)
      await AuthService.logout();
    } catch (err) {
      console.error("Erro ao limpar sessão no servidor", err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

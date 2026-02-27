import { createContext, useState, useEffect } from "react";
import AuthService from "../services/auth/AuthService";

const AuthContext = createContext();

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
        setUser({ loggedIn: true }); // Aqui você poderia buscar os dados reais do perfil
      } catch (err) {
        setUser(null);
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
    await AuthService.logout();
    setUser(null); // Limpa o estado e redireciona
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

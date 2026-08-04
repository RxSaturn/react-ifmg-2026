import { Navigate, Outlet } from "react-router-dom";
import UseAuth from "../hooks/UseAuth";

const ProtectedRoute = () => {
  const { user, loading } = UseAuth();
  // Enquanto o AuthProvider está tentando dar o "silent refresh" no backend
  // 1. Enquanto loading for true OU o user for undefined (estado inicial do F5),
  // o componente para aqui e não executa o <Navigate />.
  if (loading || user === undefined) {
    return (
      <div
        style={{ display: "flex", justifyContent: "center", padding: "20px" }}
      >
        <h3>Autenticando...</h3>
      </div>
    );
  }
  // Se não estiver logado, manda para o login
  // Se estiver logado, apenas libera o Outlet (que será o Layout)
  return user ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;

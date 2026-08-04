import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";

/**
 * Hook personalizado
 * Ele encapsula o useContext e adiciona uma verificação de segurança.
 */
const UseAuth = () => {
  const context = useContext(AuthContext);

  // Se o context for undefined, significa que o componente que
  // tentou usar o hook não está dentro do <AuthProvider />
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }

  return context;
};

export default UseAuth;

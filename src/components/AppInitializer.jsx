import { useContext } from "react";
import { RouterProvider } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import router from "../routers/router";

const AppInitializer = () => {
  const { loading } = useContext(AuthContext);

  // Enquanto o AuthContext faz o primeiro 'refresh' no Render:
  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.spinner}></div>
        <h3 style={styles.text}>Autenticando sessão...</h3>
        <p style={styles.subtext}>Aguardando resposta do servidor (Render)</p>
      </div>
    );
  }

  // Só libera o roteador quando o loading for false
  return <RouterProvider router={router} />;
};

// Estilização rápida para não depender de CSS externo agora
const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    backgroundColor: "#f4f4f9",
    fontFamily: "sans-serif",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: "4px solid #ddd",
    borderTop: "4px solid #3498db",
    borderRadius: "50%",
    animation: "spin 1s linear infinite",
    marginBottom: "20px",
  },
  text: { color: "#333", margin: "0" },
  subtext: { color: "#666", fontSize: "0.9rem" },
};

export default AppInitializer;

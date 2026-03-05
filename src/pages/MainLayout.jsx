import { Outlet, NavLink } from "react-router-dom";
import UseAuth from "../hooks/UseAuth";
import "./MainLayout.css";
const MainLayout = () => {
  const { user, logout } = UseAuth();
  return (
    <>
      <header>
        <h1>ÁREA DO USUÁRIO LOGADO</h1>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span>Usuário: {user?.username}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </header>
      <main>
        {/**
         * Páginas são renderizadas aqui (em Outlet)
         */}
        <Outlet />
      </main>
      <footer>
        <small>Projeto das aulas finais</small>
      </footer>
    </>
  );
};

export default MainLayout;

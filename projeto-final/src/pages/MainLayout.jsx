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
        <br />
        <nav className="nav-container">
          <NavLink to="/products" className="nav-link">
            Store
          </NavLink>{" "}
          |
          <NavLink to="/profile" className="nav-link">
            Profile
          </NavLink>
        </nav>
      </header>
      <main>
        {/**
         * Páginas são renderizadas aqui (em Outlet)
         */}
        <Outlet />
      </main>
      <footer>
        <small>Projeto das aulas finais - 10/03/2026 e 11/03/2026</small>
      </footer>
    </>
  );
};

export default MainLayout;

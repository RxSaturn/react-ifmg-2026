import { createBrowserRouter, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import ListProducts from "../pages/ListProducts";
import Profile from "../pages/ProfileUser";
import MainLayout from "../pages/MainLayout";
import ProtectedRoute from "../components/ProtectedRoute";
import ProductDetail from "../pages/ProductDetail";
import NotFound from "../pages/NotFound";
// Definimos o roteador como um objeto
const router = createBrowserRouter([
  {
    //Redirecionamento / -> LOGIN
    path: "/",
    element: <Navigate to="/login" replace />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    // O ProtectedRoute age como o "guarda" para todas as rotas filhas
    // Nível 1: Segurança
    element: <ProtectedRoute />,
    children: [
      {
        // Nível 2: Aparência (Layout)
        element: <MainLayout />,
        children: [
          {
            path: "*",
            element: <NotFound />,
          },
          {
            path: "/products",
            element: <ListProducts />,
          },
          {
            path: "/products/:id",
            element: <ProductDetail />,
          },
          {
            path: "/profile",
            element: <Profile />,
          },
        ],
      },
    ],
  },
]);

export default router;

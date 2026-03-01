import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import router from "./routers/router";
function App() {
  // O AuthProvider DEVE envolver o RouterProvider
  // para que o ProtectedRoute consiga consumir o useAuth()
  return (
    <>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </>
  );
}

export default App;

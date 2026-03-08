import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import router from "./routers/router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Criamos o cliente que gerenciará o cache
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // ✅ Impede que o app tente buscar 3x um produto que não existe
      retry: (failureCount, error) => {
        if (error.status === 404) return false;
        return failureCount < 3; // 3 vezes é tentativa padrão
      },
    },
  },
});

function App() {
  // O AuthProvider DEVE envolver o RouterProvider
  // para que o ProtectedRoute consiga consumir o useAuth()
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;

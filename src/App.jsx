import { AuthProvider } from "./contexts/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppInitializer from "./components/AppInitializer";

// Criamos o cliente que gerenciará o cache
const queryClient = new QueryClient();

function App() {
  // O AuthProvider DEVE envolver o RouterProvider
  // para que o ProtectedRoute consiga consumir o useAuth()
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <AppInitializer />
        </AuthProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;

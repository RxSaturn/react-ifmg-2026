# Instalar pacotes

## npm install axios react-router-dom (cliente http | rotas da aplicação)

## npm install react-hook-form (Forms)

## npm install @tanstack/react-query (cache, sincronização e estados de carregamento)

# Camadas do projeto:

### 1. Camada de Autenticação e Estado -> AuthContext.jsx, AuthProvider, AuthService.js

### 2. Camada de Roteamento e Segurança -> router.js,ProtectedRoute.jsx, MainLayout.jsx

### 3. Camada de Comunicação (API) -> ApiAuth, ApiStore

### 4. Camada de Páginas e Dados -> Login.jsx, ListProducts.jsx, ProductDetail.jsx, NotFound.jsx

## CRIE UM ARQUIVO .env na raiz do projeto

### Conteudo:

#### VITE_AUTH_API_URL=https://backend-autenticacao.onrender.com

#### VITE_FAKE_STORE_API_URL=https://fakestoreapi.com/

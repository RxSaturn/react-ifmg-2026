import { useForm } from "react-hook-form";
import UseAuth from "../hooks/UseAuth";
import { useNavigate, Navigate } from "react-router-dom";

const Login = () => {
  const { login, user, loading } = UseAuth();
  const navigate = useNavigate();

  // Configuração do formulário com validação básica
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      username: "admin",
      password: "123",
    },
  });

  // Se o AuthProvider ainda estiver checando o cookie, não mostramos nada
  if (loading) return <div>Carregando... Aguarde um pouco...</div>;

  // REDIRECIONAMENTO AUTOMÁTICO:
  // Se o usuário já estiver logado e tentar acessar /login,
  // nós o mandamos direto para o dashboard.
  if (user) {
    return <Navigate to="/products" replace />;
  }

  const onSubmit = async (data) => {
    try {
      // Chamada para a nossa função de login no Contexto
      await login(data.username, data.password);
      // Se o login for bem-sucedido, o estado 'user' mudará
      // e o componente será redirecionado pelo bloco acima ou pelo navigate
      navigate("/products");
    } catch (err) {
      console.error("Falha na autenticação", err);
      alert("Credenciais inválidas");
    }
  };

  return (
    <div>
      <h2>Aŕea de login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="username">
          Usuário:{" "}
          <input
            id="username"
            type="text"
            {...register("username", { required: "Informe seu usuário" })}
          />
          {errors.username && <span>{errors.username.message}</span>}
        </label>
        <br />

        <label htmlFor="password">
          Senha:{" "}
          <input
            id="password"
            type="password"
            {...register("password", { required: "Informe sua senha" })}
          />
          {errors.password && <span>{errors.password.message}</span>}
        </label>
        <br />
        <br />
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Autenticando..." : "Fazer login"}
        </button>
      </form>
    </div>
  );
};

export default Login;

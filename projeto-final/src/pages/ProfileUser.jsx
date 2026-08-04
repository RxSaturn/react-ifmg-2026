import UseAuth from "../hooks/UseAuth";

const ProfileUser = () => {
  const { user } = UseAuth();
  // Caso o usuário acesse a rota mas o objeto user ainda não esteja preenchido
  if (!user) return <div>Carregando dados do perfil...</div>;
  return (
    <>
      <h1>Perfil do Usuário</h1>
      <p>
        Nome de usuário: <b>{user.username}</b>
      </p>
    </>
  );
};

export default ProfileUser;

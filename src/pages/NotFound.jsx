import { useNavigate } from "react-router-dom";
const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div align="center">
      <h1>Essa página não existe....</h1>
      <button onClick={() => navigate(-1)}>VOLTAR</button>
    </div>
  );
};

export default NotFound;

import { useParams, useNavigate } from "react-router-dom";
import UseProductDetail from "../hooks/UseProductDetail";

const ProductDetail = () => {
  // Pega o ID da URL
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, isError } = UseProductDetail(id);

  if (isLoading) return <div>Carregando detalhes do produto...</div>;
  if (isError) return <div>Erro ao carregar o produto.</div>;

  return (
    <>
      <div>
        <button onClick={() => navigate(-1)}>VOLTAR</button>
      </div>
      <div>
        <h3>
          {product.title} - ID ({id})
        </h3>
        <h4>$ {product.price.toFixed(2)}</h4>
        <p>Categoria: {product.category}</p>
        <p>Descrição: {product.description}</p>
      </div>
    </>
  );
};

export default ProductDetail;

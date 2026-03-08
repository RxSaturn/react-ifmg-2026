import { useParams, useNavigate } from "react-router-dom";
import UseProductDetail from "../hooks/UseProductDetail";

const ProductDetail = () => {
  // Pega o ID da URL
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: product, isLoading, isError } = UseProductDetail(id);

  if (isLoading) return <div>Carregando detalhes do produto...</div>;
  if (isError || !product) return <div>Erro ao carregar o produto.</div>;

  return (
    <>
      <div>
        <p align="center">
          <img
            src={product.image}
            style={{ width: "400px", height: "300px" }}
          />
        </p>
        <h3>
          {product.title} - ID ({id})
        </h3>
        <h4>$ {product.price.toFixed(2)}</h4>
        <p>Categoria: {product.category}</p>
        <p>Descrição: {product.description}</p>
      </div>
      <div align="center">
        <button onClick={() => navigate(-1)}>VOLTAR</button>
      </div>
    </>
  );
};

export default ProductDetail;

import UseProducts from "../hooks/UseProducts";
import { Link } from "react-router-dom";

const ListProducts = () => {
  // O React Query já nos entrega tudo o que precisamos
  /**
   * O apelido (: products):
   * Como o React Query chama o retorno padrão de data,
   * nós usamos os dois pontos para renomeá-lo para products. Isso deixa o código mais semântico (é melhor ler products.map do que data.map).
   */
  const { data: products, isLoading, isError, error } = UseProducts();

  if (isLoading) return <div>Carregando lista de produtos....</div>;

  if (isError) return <div>Erro ao buscar produtos: {error.message}</div>;

  return (
    <div>
      <h1>Catálogo de serviços</h1>
      {products?.map((p) => (
        <h6>
          <Link to={`/products/${p.id}`}>
            <h6>{products.title}</h6>
          </Link>
        </h6>
      ))}
    </div>
  );
};

export default ListProducts;

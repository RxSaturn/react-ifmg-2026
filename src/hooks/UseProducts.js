import { useQuery } from "@tanstack/react-query";
import StoreService from "../services/store/StoreService";

const UseProducts = () => {
  return useQuery({
    // Identificador único para o cache
    queryKey: ["products"],
    // A função que busca os dados (graças a instância do axios)
    queryFn: StoreService.getAll,
    // Os dados são considerados "frescos" por 5 minutos
    staleTime: 1000 * 60 * 5,
  });
};

export default UseProducts;

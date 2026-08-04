import { useQuery } from "@tanstack/react-query";
import StoreService from "../services/store/StoreService";

const UseProductDetail = (id) => {
  return useQuery({
    // O ID faz parte da chave para o cache ser individual
    queryKey: ["product", id],
    queryFn: () => StoreService.getById(id),
    // Só executa se o ID existir
    enabled: !!id, // -> DoubleBang
  });
};

export default UseProductDetail;

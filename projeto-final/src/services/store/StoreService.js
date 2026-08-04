import fakeStoreApi from "./ApiFakeStore";

const StoreService = {
  getAll: async () => {
    // Como o interceptor retorna direto o response.data,
    // aqui 'products' já será o array de objetos.
    return await fakeStoreApi.get("/products");
  },

  getById: async (id) => {
    return await fakeStoreApi.get(`/products/${id}`);
  },
};

export default StoreService;

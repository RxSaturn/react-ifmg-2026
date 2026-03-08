import fakeStoreApi from "./ApiFakeStore";

const StoreService = {
  getAll: async () => {
    // Como o interceptor retorna direto o response.data,
    // aqui 'products' já será o array de objetos.
    return await fakeStoreApi.get("/products");
  },

  getById: async (id) => {
    try {
      const response = await fakeStoreApi.get(`/products/${id}`);
      // A FakeStore às vezes retorna 200 com corpo vazio para IDs falsos
      if (!response.data) return null;
      return response.data;
    } catch (error) {
      // ✅ O SEGREDO: Em vez de deixar o erro "subir",
      // tratamos ele aqui e retornamos null ou um objeto de erro controlado.
      console.warn("Produto não encontrado, tratando erro silenciosamente.");
      return null;
    }
  },
};

export default StoreService;

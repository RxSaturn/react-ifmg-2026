import api from "./AxiosAuth";

export const login = async (credentials) => {
  return api.post("/auth/login", credentials);
};

export const logout = async () => {
  return api.post("/auth/logout");
};

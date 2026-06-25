import axiosClient from "./axiosClient";

export const getBrands = (categoryId) => {
  const params = categoryId ? { categoryId } : {};
  return axiosClient.get("/brand", { params });
};

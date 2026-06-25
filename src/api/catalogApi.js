import axiosClient from "./axiosClient";

export const filterCatalog = (filters = {}) => {
  const params = {
    categoryId: filters.categoryId || undefined,
    brandId: filters.brandId || undefined,
    productName: filters.name || undefined,
    color: filters.color || undefined,
  };
  return axiosClient.get("/catalog/filter", { params });
};

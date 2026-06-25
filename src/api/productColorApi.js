import axiosClient from "./axiosClient";

export const getAllProductColors = () => {
  return axiosClient.get("/product-color");
};

export const getDistinctColors = () => {
  return axiosClient.get("/product-color/distinct");
};

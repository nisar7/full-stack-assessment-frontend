import axiosClient from "./axiosClient";

export const placeOrder = (orderDto) => {
  return axiosClient.post("/orders", orderDto);
};

export const getOrderHistory = () => {
  return axiosClient.get("/orders/history");
};

export const markOrderCompleted = (orderId) => {
  return axiosClient.patch(`/orders/${orderId}/complete`);
};

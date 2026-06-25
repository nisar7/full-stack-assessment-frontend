import React from "react";
import OrderHistoryItem from "./OrderHistoryItem";

const OrderHistoryList = ({ orders }) => {
  if (!orders.length) {
    return <p>No orders yet.</p>;
  }

  return (
    <div>
      {orders.map((order) => (
        <OrderHistoryItem key={order.id} order={order} />
      ))}
    </div>
  );
};

export default OrderHistoryList;

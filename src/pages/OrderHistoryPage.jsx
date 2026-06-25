import React, { useState, useEffect } from "react";
import { Table, Button, Spinner, Badge } from "reactstrap";
import { getOrderHistory, markOrderCompleted } from "../api/orderApi";

import Pagination from "../components/productListing/Pagination";

const PAGE_SIZE = 5;

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await getOrderHistory();
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleComplete = async (orderId) => {
    try {
      await markOrderCompleted(orderId);
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert("Failed to update order.");
    }
  };

  const totalPages = Math.ceil(orders.length / PAGE_SIZE) || 1;
  const paginatedOrders = orders.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  if (loading) return <Spinner />;

  return (
    <>
      <Table bordered>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Product ID</th>
            <th>Product Name</th>
            <th>Product Color</th>
            <th>Order Status</th>
            <th>Order Date Time</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {paginatedOrders.map((order) => {
            const item = order.items?.[0];
            const product = item?.productColor?.product;

            return (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{product?.id}</td>
                <td>{product?.name}</td>
                <td>{item?.productColor?.colorName}</td>
                <td>
                  <Badge
                    color={order.status === "completed" ? "success" : "warning"}
                  >
                    {order.status}
                  </Badge>
                </td>
                <td>{new Date(order.createdAt).toLocaleString()}</td>
                <td>
                  {order.status !== "completed" && (
                    <Button
                      color="primary"
                      size="sm"
                      onClick={() => handleComplete(order.id)}
                    >
                      Set Completed
                    </Button>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>

      <Pagination page={page} totalPages={totalPages} setPage={setPage} />
    </>
  );
};

export default OrderHistoryPage;

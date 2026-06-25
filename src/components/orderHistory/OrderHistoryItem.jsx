import React from "react";
import {
  Card,
  CardBody,
  CardTitle,
  ListGroup,
  ListGroupItem,
  Badge,
} from "reactstrap";

const OrderHistoryItem = ({ order }) => {
  return (
    <Card className="mb-3">
      <CardBody>
        <CardTitle tag="h6" className="d-flex justify-content-between">
          <span>Order #{order.id}</span>
          <Badge color="info">{order.status}</Badge>
        </CardTitle>
        <p className="mb-1">
          Date: {new Date(order.createdAt).toLocaleString()}
        </p>
        <p className="mb-2 fw-bold">Total: RM {order.totalAmount}</p>

        <ListGroup>
          {order.items?.map((item) => (
            <ListGroupItem key={item.id}>
              {item.productColor?.product?.name} ({item.productColor?.colorName}
              ) × {item.quantity} — RM {item.price}
            </ListGroupItem>
          ))}
        </ListGroup>
      </CardBody>
    </Card>
  );
};

export default OrderHistoryItem;

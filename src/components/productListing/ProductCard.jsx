import React from "react";
import { Card, CardBody, CardTitle, CardText, Button } from "reactstrap";

const ProductCard = ({ productColor, onPlaceOrder }) => {
  const { colorName, imageUrl, product } = productColor;


  return (
    <Card className="mb-4 text-center h-100">
      <CardBody className="d-flex flex-column">
        <img
          src={imageUrl || "/images/placeholder.png"}
          alt={`${product?.name} ${colorName}`}
          style={{
            height: "150px",
            objectFit: "contain",
            marginBottom: "1rem",
          }}
        />
        <CardTitle tag="h6">
          {product?.name} ({colorName})
        </CardTitle>
        <CardText className="fw-bold">RM {product?.price}</CardText>
        <Button
          color="primary"
          className="mt-auto"
          onClick={() => onPlaceOrder(productColor)}
        >
          Place Order
        </Button>
      </CardBody>
    </Card>
  );
};

export default ProductCard;

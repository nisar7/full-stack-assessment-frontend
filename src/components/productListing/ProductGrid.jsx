import React from "react";
import { Row, Col } from "reactstrap";
import ProductCard from "./ProductCard";

const ProductGrid = ({ productColors, onPlaceOrder }) => {
  if (!productColors.length) {
    return <p>No products found.</p>;
  }

  return (
    <Row>
      {productColors.map((pc) => (
        <Col key={pc.id} sm="6" md="4" lg="3">
          <ProductCard productColor={pc} onPlaceOrder={onPlaceOrder} />
        </Col>
      ))}
    </Row>
  );
};

export default ProductGrid;

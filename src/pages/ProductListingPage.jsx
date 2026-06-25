import React from "react";
import { Row, Col, Spinner } from "reactstrap";
import SearchFilterSidebar from "../components/productListing/SearchFilterSidebar";
import ProductGrid from "../components/productListing/ProductGrid";
import Pagination from "../components/productListing/Pagination";

import { useCatalogFilter } from "../hooks/useCatalogFilter";
import { placeOrder } from "../api/orderApi";

const ProductListingPage = () => {


  const { loading, productColors, totalPages, page, setPage, search } =
    useCatalogFilter();

  const handlePlaceOrder = async (productColor) => {
    try {
      await placeOrder({
        productColorId: productColor.id,
      });
      alert("Order placed successfully!");
    } catch (err) {
      alert("Failed to place order.");
      console.error(err);
    }
  };

  return (
    <Row>
      <Col md="3">
        <SearchFilterSidebar onSearch={search} />
      </Col>
      <Col md="9">
        {loading ? (
          <Spinner />
        ) : (
          <>
            <ProductGrid
              productColors={productColors}
              onPlaceOrder={handlePlaceOrder}
            />
            <Pagination page={page} totalPages={totalPages} setPage={setPage} />
          </>
        )}
      </Col>
    </Row>
  );
};

export default ProductListingPage;

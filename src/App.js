import React, { useState } from "react";
import { Container } from "reactstrap";
import NavTabs from "./components/layout/NavTabs";
import ProductListingPage from "./pages/ProductListingPage";
import OrderHistoryPage from "./pages/OrderHistoryPage";

function App() {
  const [activeTab, setActiveTab] = useState("listing");

  return (
    <Container className="mt-4">
      <NavTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      {activeTab === "listing" ? <ProductListingPage /> : <OrderHistoryPage />}
    </Container>
  );
}

export default App;

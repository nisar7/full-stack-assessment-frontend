import React, { useState } from "react";
import { Form, FormGroup, Label, Input, Button } from "reactstrap";
import { useCategories } from "../../hooks/useCategories";
import { useBrands } from "../../hooks/useBrands";
import { useColors } from "../../hooks/useColors";

const SearchFilterSidebar = ({ onSearch }) => {
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [brandId, setBrandId] = useState("");
  const [color, setColor] = useState("");

  const colors = useColors();

  const categories = useCategories();
  const brands = useBrands(categoryId);

  const handleCategoryChange = (e) => {
    setCategoryId(e.target.value);
    setBrandId(""); // reset brand when category changes
  };

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({ name, categoryId, brandId, color });
  };

  return (
    <Form onSubmit={handleSearch}>
      <h5>Search Filter</h5>

      <FormGroup>
        <Label>Product Name</Label>
        <Input
          placeholder="Enter Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </FormGroup>

      <FormGroup>
        <Label>Category</Label>
        <Input type="select" value={categoryId} onChange={handleCategoryChange}>
          <option value="">Select Category</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </Input>
      </FormGroup>

      <FormGroup>
        <Label>Brand</Label>
        <Input
          type="select"
          value={brandId}
          onChange={(e) => setBrandId(e.target.value)}
        
        >
          <option value="">Select Brand</option>
          {brands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
            </option>
          ))}
        </Input>
      </FormGroup>

      <FormGroup>
        <Label>Color</Label>
        <Input
          type="select"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        >
          <option value="">Select Color</option>
          {colors.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Input>
      </FormGroup>

      <Button color="primary" block type="submit">
        Search
      </Button>
    </Form>
  );
};

export default SearchFilterSidebar;

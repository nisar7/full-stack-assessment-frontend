import { useState, useEffect } from "react";
import { getBrands } from "../api/brandApi";

export const useBrands = (categoryId) => {
  const [brands, setBrands] = useState([]);

  useEffect(() => {
    if (!categoryId) {
      setBrands([]);
      return;
    }
    getBrands(categoryId).then((res) => setBrands(res.data));
  }, [categoryId]);

  return brands;
};

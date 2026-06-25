import { useState, useEffect, useMemo } from "react";
import { getAllProductColors } from "../api/productColorApi";

const PAGE_SIZE = 8;

export const useProductColors = () => {
  const [allColors, setAllColors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [filters, setFilters] = useState({
    name: "",
    categoryId: "",
    brandId: "",
    color: "",
  });
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getAllProductColors();
        setAllColors(res.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredColors = useMemo(() => {
    return allColors.filter((pc) => {
      const matchesName = filters.name
        ? pc.product?.name?.toLowerCase().includes(filters.name.toLowerCase())
        : true;
      const matchesCategory = filters.categoryId
        ? pc.product?.brand?.category?.id === Number(filters.categoryId)
        : true;
      const matchesBrand = filters.brandId
        ? pc.product?.brand?.id === Number(filters.brandId)
        : true;
      const matchesColor = filters.color
        ? pc.colorName?.toLowerCase() === filters.color.toLowerCase()
        : true;

      return matchesName && matchesCategory && matchesBrand && matchesColor;
    });
  }, [allColors, filters]);

  const totalPages = Math.ceil(filteredColors.length / PAGE_SIZE) || 1;

  const paginatedColors = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredColors.slice(start, start + PAGE_SIZE);
  }, [filteredColors, page]);

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    setPage(1); // reset to page 1 on new search
  };

  return {
    loading,
    error,
    productColors: paginatedColors,
    totalPages,
    page,
    setPage,
    applyFilters,
  };
};

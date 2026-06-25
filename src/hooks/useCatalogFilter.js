import { useState, useEffect, useMemo, useCallback } from "react";
import { filterCatalog } from "../api/catalogApi";

const PAGE_SIZE = 8;

export const useCatalogFilter = () => {
  const [productColors, setProductColors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  const fetchData = useCallback(async (filters = {}) => {
    try {
      setLoading(true);
      setError(null);
      const res = await filterCatalog(filters);

      setProductColors(res.data);
      setPage(1);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData({});
  }, [fetchData]);

  const totalPages = Math.ceil(productColors.length / PAGE_SIZE) || 1;

  const paginatedColors = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return productColors.slice(start, start + PAGE_SIZE);
  }, [productColors, page]);

  return {
    loading,
    error,
    productColors: paginatedColors,
    totalPages,
    page,
    setPage,
    search: fetchData,
  };
};

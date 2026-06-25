import { useState, useEffect } from "react";
import { getDistinctColors } from "../api/productColorApi";

export const useColors = () => {
  const [colors, setColors] = useState([]);

  useEffect(() => {
    getDistinctColors().then((res) => setColors(res.data));
  }, []);

  return colors;
};

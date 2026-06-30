import { useState, useEffect } from "react";
import productsData from "../products.json";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      setProducts(productsData);
    } catch (err) {
      setError("Producten konden niet worden geladen.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { products, loading, error };
}

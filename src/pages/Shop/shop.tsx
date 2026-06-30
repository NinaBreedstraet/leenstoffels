"use client";

import { useState, useMemo } from "react";
import ProductCard from "../../components/Products/product";
import ProductFilters from "../../components/Products/ProductFilters";
import productsData from "../../products.json";
import { Link } from "react-router-dom";

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Unieke categorieën en tags ophalen uit de data
  const categories = useMemo(() => {
    return Array.from(new Set(productsData.products.map((p) => p.category)));
  }, []);

  const tags = useMemo(() => {
    return Array.from(new Set(productsData.products.flatMap((p) => p.tags)));
  }, []);

  // Producten filteren op basis van geselecteerde categorie en tags
  const filteredProducts = useMemo(() => {
    return productsData.products.filter((product) => {
      const matchesCategory =
        !selectedCategory || product.category === selectedCategory;

      const matchesTags =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => product.tags.includes(tag));

      return matchesCategory && matchesTags;
    });
  }, [selectedCategory, selectedTags]);

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  return (
    <div style={{ padding: "5vw", textAlign: "center", paddingTop: "0" }}>
      <ProductFilters
        categories={categories}
        tags={tags}
        selectedCategory={selectedCategory}
        selectedTags={selectedTags}
        onCategoryChange={setSelectedCategory}
        onTagToggle={handleTagToggle}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {filteredProducts.map((product) => (
          <Link
            key={product.id}
            to={`/shop/${product.id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </div>
  );
}

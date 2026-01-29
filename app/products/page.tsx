"use client";

import { useState, useMemo } from "react";
import styles from "../styles/products.module.css";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    );

    if (sort === "low-to-high") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high-to-low") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "medium") list = list.filter((p) => p.price >= 500 && p.price <= 2000);

    return list;
  }, [search, sort]);

  return (
    <div className={styles.productsContainer}>
      <h1>Products</h1>

      <div className={styles.filterBar}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className={styles.searchInput}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className={styles.sortSelect}
        >
          <option value="">Sort By</option>
          <option value="low-to-high">Price: Low → High</option>
          <option value="high-to-low">Price: High → Low</option>
          <option value="medium">Medium Price</option>
        </select>
      </div>

      <div className={styles.productsGrid}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
  );
}

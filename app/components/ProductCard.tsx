"use client";

import Link from "next/link";
import styles from "../styles/products.module.css";

export default function ProductCard({ product }: any) {
  return (
    <div className={styles["product-card"]}>
      <div className={styles["product-image"]}>
        <img src={product.image} alt={product.title} />
      </div>

      <h3 className={styles["product-title"]}>{product.title}</h3>
      <p className={styles["product-price"]}>₹ {product.price}</p>

      <div className={styles["product-actions"]}>
        <Link href={`/products/${product.id}`}>
          <button className={`${styles.btn} ${styles["btn-view"]}`}>
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
}

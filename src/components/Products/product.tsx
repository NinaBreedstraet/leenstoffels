import { useState } from "react";
import styles from "./Product.module.scss";
import type { Product, ProductImage } from "./types";

export default function ProductCard({ product }: { product: Product }) {
  const [currentImage, setCurrentImage] = useState<number>(0);

  const price: number = product.price;
  const currency: string = product.currency;
  const images: ProductImage[] = product.images;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={images[currentImage].url}
          alt={images[currentImage].alt}
          className={styles.image}
        />
      </div>

      <div className={styles.info}>
        <p className={styles.title}>{product.name}</p>
        <div className={styles.footer}>
          <span className={styles.price}>
            {new Intl.NumberFormat("nl-BE", {
              style: "currency",
              currency,
            }).format(price)}
          </span>
          <button
            className={styles.addButton}
            onClick={() =>
              alert(`"${product.name}" toegevoegd aan winkelwagen`)
            }
            aria-label="In winkelwagen"
          >
            <img src="/images/tekentjeslalala-43.png" alt="" />
          </button>
        </div>
      </div>
    </article>
  );
}

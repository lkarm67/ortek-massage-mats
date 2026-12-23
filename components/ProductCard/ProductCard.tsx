import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import styles from "./ProductCard.module.css";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>

        <ul className={styles.features}>
          {product.benefits.slice(0, 3).map((benefit) => (
            <li key={benefit.title}>{benefit.title}</li>
        ))}
        </ul>

        <Link 
          href={`/products/${product.slug}`} 
          className={styles.link}
        >
          Детальніше
        </Link>
      </div>
    </article>
  );
}
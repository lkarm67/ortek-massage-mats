import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard/ProductCard";
import styles from "./ProductCatalog.module.css";


export default function ProductCatalog() {
  return (
    <section id="catalog" className={styles.catalog}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>КАТАЛОГ ORTEK</span>
          <h2>Оберіть свій масажний килимок</h2>
          <p>
            Різні види поверхонь, набори та можливості для руху й гри.
            Знайдіть варіант, який вам підходить.
          </p>
        </div>

        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

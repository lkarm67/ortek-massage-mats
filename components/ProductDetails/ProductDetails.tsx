import Image from "next/image";
import Link from "next/dist/client/link";
import styles from "./ProductDetails.module.css";

export default function ProductDetails() {
  return (
    <section id="ortek-mix-6" className={styles.details}>
      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Знайомтеся: ORTEK</p>

          <h2 className={styles.title}>
            Масажний килимок ORTEK MIX — 6 елементів
          </h2>

          <p className={styles.description}>
            Різноманітні рельєфні поверхні для цікавих тактильних
            відчуттів, руху та активних ігор.
          </p>

          <ul className={styles.features}>
            <li>6 модульних елементів</li>
            <li>Різні рельєфні поверхні</li>
            <li>Можливість поєднувати елементи</li>
          </ul>

          <Link
            href="/products/ortek-mix-6"
            className={styles.orderButton}
          >
            Детальніше
          </Link>
        </div>

        <div className={styles.imageWrapper}>
          <Image
            src="/images/products/ortek-mix-6/main.webp"
            alt="ORTEK MIX (6)"
            width={400}
            height={300}
            className={styles.image}
          />
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import styles from "./Gift.module.css";

export default function Gift() {
  return (
    <section className={styles.section} id="gift">
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            ПРИЄМНИЙ БОНУС ДО ПОКУПКИ
          </span>

          <h2 className={styles.title}>
            Подарунок кожному покупцеві
          </h2>

          <p className={styles.description}>
            Разом із масажним килимком ви отримаєте ілюстрований
            комплект карток із вправами.
          </p>

          <p className={styles.description}>
            На кожній картці — назва вправи, малюнок і коротке
            пояснення виконання.
          </p>

          <p className={styles.description}>
            PDF-комплект можна зберегти на телефон, планшет
            чи комп&apos;ютер або роздрукувати.
          </p>

          <Link href="#catalog" className={styles.button}>
            Обрати килимок
          </Link>
        </div>

        <div className={styles.preview}>
  <Image
    src="/images/gift/gift-box.png"
    alt="Подарункова коробка з червоною стрічкою"
    width={200}
    height={200}
    className={styles.giftImage}
  />

  <div className={styles.document}>
    <span className={styles.documentLabel}>PDF</span>
    <div className={styles.documentIcon}>✦</div>
    <h3>Картки з вправами</h3>
    <p>Ілюстрований комплект для занять на масажному килимку</p>
    <div className={styles.documentLines}>
      <span />
      <span />
      <span />
    </div>
  </div>

  <span className={styles.previewCaption}>
    Зручно зберігати та використовувати
  </span>
</div>
      </div>
    </section>
  );
}

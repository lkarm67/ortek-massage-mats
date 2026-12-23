
import Image from "next/image";
import Link from "next/link";
import { products, type Product } from "@/data/products";
import ContactForm from "../ContactForm/ContactForm";
import styles from "./ProductLanding.module.css";

type ProductLandingProps = {
  product: Product;
};

const productImages = "/images/products/ortek-mix-6";

export default function ProductLanding({
  product,
}: ProductLandingProps) {
  const relatedProducts = products.filter((item) =>
    product.relatedProducts.includes(item.slug)
  );

  return (
    <main className={styles.page}>
      {/* Навігація */}
      <div className={styles.breadcrumb}>
        <Link href="/">Головна</Link>
        <span>/</span>
        <span>{product.name}</span>
      </div>

      {/* Перший екран */}
      <section className={styles.hero}>
        <div className={styles.heroImage}>
          <Image
            src={product.image}
            alt={product.name}
            width={650}
            height={650}
            priority
          />
        </div>

        <div className={styles.heroContent}>
          <p className={styles.eyebrow}>ORTEK · Масажні килимки</p>

          <h1>{product.name}</h1>

          <p className={styles.subtitle}>{product.subtitle}</p>

          <div className={styles.price}>
            {product.price.toLocaleString("uk-UA")} грн
          </div>

          <p className={styles.priceNote}>Роздрібна ціна</p>

          <a href="#contact" className={styles.primaryButton}>
            Замовити
          </a>

          <p className={styles.heroNote}>Для дітей і дорослих</p>
        </div>
      </section>

      {/* Про масажний килимок */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2>Про масажний килимок</h2>

          <div className={styles.imageTextRow}>
            <div className={styles.imageTextContent}>
              <p className={styles.description}>
                {product.description}
              </p>
            </div>

            <div className={styles.sectionImage}>
              <Image
                src={`${productImages}/6-pazzles-round.webp`}
                alt="Масажні пазли ORTEK — шість елементів"
                width={600}
                height={500}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Переваги */}
      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <h2>Переваги килимка</h2>

          <div className={styles.cardGrid}>
            {product.benefits.map((benefit, index) => (
              <article className={styles.card} key={index}>
                <span className={styles.cardNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Як килимок впливає на стопи */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2>Як килимок впливає на стопи</h2>

          <div className={`${styles.imageTextRow} ${styles.imageLeft}`}>
            <div className={styles.sectionImage}>
              <Image
                src={`${productImages}/ortek-6-child-legs.jpg`}
                alt="Дитячі ноги на масажному килимку ORTEK"
                width={600}
                height={500}
              />
            </div>

            <div className={styles.imageTextContent}>
              <ul className={styles.checkList}>
                {product.effects.map((effect, index) => (
                  <li key={index}>{effect}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Показання та протипоказання */}
      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <h2>Показання до застосування</h2>

          <div className={styles.cardGrid}>
            {product.indications.map((item, index) => (
              <article className={styles.card} key={index}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <p className={styles.disclaimer}>
            Застосування килимка при порушеннях розвитку стоп
            не замінює консультації лікаря та індивідуально
            підібраного комплексу лікувальних вправ.
          </p>

          <h2>Протипоказання</h2>

          <ul className={styles.warningList}>
            {product.contraindications.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Текстури */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2>Шість фактур — три рівні жорсткості</h2>

          <p className={styles.description}>
            У комплекті поєднані м&apos;які, середні та жорсткі
            рельєфні поверхні. Кожна фактура має свої особливості.
          </p>

          <div className={styles.textureGrid}>
            {product.textures.map((texture) => (
              <article
                className={styles.textureCard}
                key={texture.name}
              >
                <div className={styles.textureImage}>
                  <Image
                    src={texture.image}
                    alt={`Масажний пазл ORTEK «${texture.name}»`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 678px) 33vw, 50vw"
                  />
                </div>

                <div className={styles.textureContent}>
                  <h3>{texture.name}</h3>

                  <span
                    className={`${styles.hardness} ${
                      styles[texture.hardness]
                    }`}
                  >
                    {texture.hardness === "soft"
                      ? "М'яка"
                      : texture.hardness === "medium"
                      ? "Середня"
                      : "Жорстка"}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Характеристики, комплектація та упаковка */}
      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <h2>Характеристики та комплектація</h2>

          <div className={styles.specificationsLayout}>
            <div className={styles.specifications}>
              {[
                ["Бренд", product.specifications.brand],
                ["Матеріал", product.specifications.material],
                ["Розмір пазла", product.specifications.moduleSize],
                ["Вага нетто", product.specifications.weight],
                ["Розмір упаковки", product.specifications.packageSize],
                ["Країна виробництва", product.specifications.country],
                ["Гарантія", product.specifications.warranty],
              ].map(([label, value]) => (
                <div className={styles.specRow} key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}

              <h3 className={styles.packageTitle}>Комплектація</h3>

              <ul className={styles.checkList}>
                {product.packageContents.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.packagePhotos}>
              <figure>
                <Image
                  src={`${productImages}/box-face.webp`}
                  alt="Передня сторона коробки ORTEK Пазли Мікс"
                  width={500}
                  height={500}
                />
                <figcaption>Передня сторона упаковки</figcaption>
              </figure>

              <figure>
                <Image
                  src={`${productImages}/box-back.webp`}
                  alt="Задня сторона коробки ORTEK Пазли Мікс"
                  width={500}
                  height={500}
                />
                <figcaption>Задня сторона упаковки</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Комплекс вправ */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2>Комплекс вправ</h2>

          <p className={styles.description}>
            Використовуйте різні поверхні килимка для
            виконання комплексу рухових вправ.
          </p>

          <div className={styles.exerciseGrid}>
            {product.exercises.map((exercise, index) => (
              <article className={styles.exercise} key={index}>
                <span>{index + 1}</span>

                <div>
                  <h3>{exercise.name}</h3>
                  <p>
                    {exercise.duration || exercise.repetitions}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.videoWrapper}>
            <iframe
              src={product.video.url}
              title={product.video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Рекомендації щодо занять */}
      <section className={styles.sectionAlt}>
        <div className={styles.container}>
          <h2>Рекомендації щодо занять</h2>

          <div className={styles.imageTextRow}>
            <div className={styles.imageTextContent}>
              <ul className={styles.checkList}>
                {product.usageRecommendations.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className={styles.sectionImage}>
              <Image
                src={`${productImages}/girl-6-pazzles.jpg`}
                alt="Дівчинка виконує вправи на масажних пазлах ORTEK"
                width={600}
                height={500}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Додаткова інформація */}
      {product.additionalInfo.length > 0 && (
        <section className={styles.sectionAlt}>
          <div className={styles.container}>
            <h2>Додаткова інформація</h2>

            <div className={styles.additionalInfoLayout}>
              <div className={styles.additionalInfoImage}>
                <Image
                  src={`${productImages}/pazzles-stack.webp`}
                  alt="Складені масажні пазли ORTEK"
                  width={600}
                  height={500}
                />
              </div>

              <div className={styles.additionalInfoContent}>
                <ul className={styles.checkList}>
                  {product.additionalInfo.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                <h3>Інші варіанти масажних пазлів ORTEK</h3>

                <p>
                  Окрім представленого комплекту, доступні:
                </p>

                <ul className={styles.checkList}>
                  <li>Комплекти в пастельних тонах.</li>
                  <li>
                    Набори з 8, 9, 10, 12, 14, 16, 18, 20, 21,
                    24 та 25 пазлів.
                  </li>
                  <li>Пазли із секторними елементами, з візерунками,  з півсферами.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Інші товари */}
      {relatedProducts.length > 0 && (
        <section className={styles.section}>
          <div className={styles.container}>
            <h2>Інші масажні килимки ORTEK</h2>

            <div className={styles.cardGrid}>
              {relatedProducts.map((item) => (
                <article className={styles.card} key={item.id}>
                  <h3>{item.name}</h3>
                  <p>{item.subtitle}</p>

                  <Link
                    href={`/products/${item.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.textLink}
                  >
                    Детальніше →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Форма замовлення */}
      <ContactForm initialProduct={product.slug} />

      {/* Підвал */}
      <footer className={styles.footer}>
        <Link href="/">ORTEK — масажні килимки</Link>
        <p>
          Інформація про товари та характеристики наведена для ознайомлення.
        </p>
      </footer>
    </main>
  );
}


import Image from "next/image";
import Link from "next/link";
import { products, type Product } from "@/data/products";
import ProductHeader from "../ProductHeader/ProductHeader";
import ContactForm from "../ContactForm/ContactForm";
import Reviews from "../Reviews/Reviews";
import FAQ from "../FAQ/FAQ";
import styles from "./ProductLanding.module.css";

type ProductLandingProps = {
  product: Product;
};

export default function ProductLanding({
  product,
}: ProductLandingProps) {
  const relatedProducts = products.filter((item) =>
    product.relatedProducts.includes(item.slug)
  );

  const specificationRows = [
    ["Бренд", product.specifications.brand],
    ["Матеріал", product.specifications.material],
    ["Розмір пазла", product.specifications.moduleSize],
    ["Вага нетто", product.specifications.weight],
    ["Розмір упаковки", product.specifications.packageSize],
    ["Країна виробництва", product.specifications.country],
    ["Гарантія", product.specifications.warranty],
  ] as const;

  return (
    <main className={styles.page}>
      <ProductHeader />

      {/* Навігаційний шлях */}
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
          <p className={styles.eyebrow}>
            ORTEK · Масажні килимки
          </p>

          <h1>{product.name}</h1>

          <p className={styles.subtitle}>{product.subtitle}</p>

          <div className={styles.price}>
            {product.price.toLocaleString("uk-UA")} грн
          </div>

          <p className={styles.priceNote}>Роздрібна ціна</p>

          <a href="#contact" className={styles.primaryButton}>
            Залишити заявку
          </a>

          <p className={styles.heroNote}>
            Для дітей і дорослих
          </p>
        </div>
      </section>

      {/* Про килимок */}
      <section className={styles.section} id="about">
        <div className={styles.container}>
          {/* Блок 1. Опис килимка */}
          <div className={styles.aboutBlock}>
            <h2>Про масажний килимок</h2>

            <div className={styles.imageTextRow}>
              <div className={styles.imageTextContent}>
                <p className={styles.description}>
                  {product.description}
                </p>
              </div>

              {product.sectionImages?.about && (
                <div className={styles.sectionImage}>
                  <Image
                    src={product.sectionImages.about}
                    alt={`${product.name} — загальний вигляд`}
                    width={600}
                    height={500}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Блок 2. Переваги */}
          <div className={styles.aboutBlock}>
            <h2>Переваги килимка</h2>

            <div className={styles.cardGrid}>
              {product.benefits.map((benefit, index) => (
                <article
                  className={styles.card}
                  key={benefit.title}
                >
                  <span className={styles.cardNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Блок 3. Вплив на стопи */}
          <div className={styles.aboutLastBlock}>
            <h2>Як килимок впливає на стопи</h2>

            <div
              className={`${styles.imageTextRow} ${styles.imageLeft}`}
            >
              {product.sectionImages?.effects && (
                <div className={styles.sectionImage}>
                  <Image
                    src={product.sectionImages.effects}
                    alt="Заняття на масажному килимку ORTEK"
                    width={600}
                    height={500}
                  />
                </div>
              )}

              <div className={styles.imageTextContent}>
                <ul className={styles.checkList}>
                  {product.effects.map((effect, index) => (
                    <li key={index}>{effect}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Кому підходить */}
      <section className={styles.sectionAlt} id="suitable">
        <div className={styles.container}>
          <h2>Кому підходить</h2>

          <h3>Показання до застосування</h3>

          <div className={styles.cardGrid}>
            {product.indications.map((item) => (
              <article className={styles.card} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

          <p className={styles.disclaimer}>
            Застосування килимка при порушеннях розвитку стоп
            не замінює консультації лікаря та індивідуально
            підібраного комплексу вправ.
          </p>

          <h3>Протипоказання</h3>

          <ul className={styles.warningList}>
            {product.contraindications.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Рельєфи */}
      <section className={styles.section} id="reliefs">
        <div className={styles.container}>
          <h2>Різноманітність масажних рельєфів</h2>

          <p className={styles.description}>
            У комплекті поєднані м&apos;які, середні та жорсткі
            рельєфні поверхні. Кожна має свої особливості.
          </p>

          <div className={styles.reliefGrid}>
            {product.reliefs.map((relief) => (
              <article
                className={styles.reliefCard}
                key={relief.name}
              >
                <div className={styles.reliefImage}>
                  <Image
                    src={relief.image}
                    alt={`Масажний пазл ORTEK «${relief.name}»`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 678px) 33vw, 50vw"
                  />
                </div>

                <div className={styles.reliefContent}>
                  <h3>{relief.name}</h3>

                  <span
                    className={`${styles.hardness} ${
                      styles[relief.hardness]
                    }`}
                  >
                    {relief.hardness === "soft"
                      ? "М'яка"
                      : relief.hardness === "medium"
                        ? "Середня"
                        : "Жорстка"}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Характеристики та комплектація */}
      <section
        className={styles.sectionAlt}
        id="specifications"
      >
        <div className={styles.container}>
          <h2>Характеристики та комплектація</h2>

          <div className={styles.specificationsLayout}>
            <div className={styles.specifications}>
              {specificationRows.map(([label, value]) => (
                <div className={styles.specRow} key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}

              <h3 className={styles.packageTitle}>
                Комплектація
              </h3>

              <ul className={styles.checkList}>
                {product.packageContents.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            {product.sectionImages?.package &&
              product.sectionImages.package.length > 0 && (
                <div className={styles.packagePhotos}>
                  {product.sectionImages.package.map(
                    (image, index) => (
                      <figure key={image}>
                        <Image
                          src={image}
                          alt={`${product.name} — упаковка, фото ${index + 1}`}
                          width={500}
                          height={500}
                        />

                        <figcaption>
                          {index === 0
                            ? "Передня сторона упаковки"
                            : index === 1
                              ? "Задня сторона упаковки"
                              : `Упаковка — фото ${index + 1}`}
                        </figcaption>
                      </figure>
                    )
                  )}
                </div>
              )}
          </div>
        </div>
      </section>

      {/* Вправи, відео та рекомендації */}
      <section className={styles.section} id="exercises">
        <div className={styles.container}>
          {/* Блок 1. Комплекс вправ */}
          <div className={styles.exerciseBlock}>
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
          </div>

          {/* Блок 2. Відео */}
          <div className={styles.videoBlock}>
            <div className={styles.videoWrapper}>
              <iframe
                src={product.video.url}
                title={product.video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          {/* Блок 3. Рекомендації */}
          <div className={styles.recommendationsBlock}>
            <h3 className={styles.recommendationsTitle}>
              Рекомендації щодо занять
            </h3>

            <div className={styles.imageTextRow}>
              <div className={styles.imageTextContent}>
                <ul className={styles.checkList}>
                  {product.usageRecommendations.map(
                    (item, index) => (
                      <li key={index}>{item}</li>
                    )
                  )}
                </ul>
              </div>

              {product.sectionImages?.recommendations && (
                <div className={styles.sectionImage}>
                  <Image
                    src={product.sectionImages.recommendations}
                    alt="Виконання вправ на масажних пазлах ORTEK"
                    width={600}
                    height={500}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Особливості цього комплекту */}
      {product.additionalInfo.length > 0 && (
        <section
          className={styles.sectionAlt}
          id="additional-info"
        >
          <div className={styles.container}>
            <h2>Особливості цього комплекту</h2>

            <div className={styles.additionalInfoLayout}>
              {product.sectionImages?.additionalInfo && (
                <div className={styles.additionalInfoImage}>
                  <Image
                    src={product.sectionImages.additionalInfo}
                    alt={`${product.name} — особливості комплекту`}
                    width={600}
                    height={500}
                  />
                </div>
              )}

              <div className={styles.additionalInfoContent}>
                <ul className={styles.checkList}>
                  {product.additionalInfo.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Відгуки */}
      <div id="reviews">
        <Reviews />
      </div>

      {/* Часті запитання */}
      <FAQ productQuestions={product.faq} />

      {/* Інші товари */}
      {relatedProducts.length > 0 && (
        <section
          className={styles.section}
          id="other-products"
        >
          <div className={styles.container}>
            <h2>Інші масажні килимки ORTEK</h2>

            <div className={styles.cardGrid}>
              {relatedProducts.map((item) => (
                <article className={styles.card} key={item.id}>
                  <h3>{item.name}</h3>
                  <p>{item.subtitle}</p>

                  <Link
                    href={`/products/${item.slug}`}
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

      {/* Форма заявки */}
      <div id="contact">
        <ContactForm initialProduct={product.slug} />
      </div>

      {/* Підвал */}
      <footer className={styles.footer}>
        <Link href="/">ORTEK — масажні килимки</Link>

        <p>
          Інформація про товари та характеристики наведена для
          ознайомлення.
        </p>
      </footer>
    </main>
  );
}

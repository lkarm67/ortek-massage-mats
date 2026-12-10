
"use client";

import { useState } from "react";
import styles from "./Reviews.module.css";

const reviews = [
  {
    id: 1,
    name: "Валерія",
    date: "20.02.2025",
    rating: 5,
    text: "Чудовий коврик, без запаху, відчуття дуже класні, дитині цікаво і ходити і повзати, я до набору окремо дозамовила пазли, окрема подяка що поклали в тих кольорах, що я попросила. Щира рекомендація.",
  },
  {
    id: 2,
    name: "Андрій",
    date: "25.07.2025",
    rating: 5,
    text: "Хороші килимки для роботи зі стопами і долонями. Брали для розробки ніжок у немовляти, але дуже добре підходить і дорослим, якщо не має змоги поїхати на море чи до берегу, де є галька, або ж на природу, де можна ходити босоніж по чомусь подібному.",
  },
  {
    id: 3,
    name: "Альона",
    date: "11.01.2026",
    rating: 5,
    text: "Чудовий килимок, сподобався, дуже корисний і приємно нагадує про море.",
  },
  {
    id: 4,
    name: "Валя",
    date: "19.11.2026",
    rating: 5,
    text: "Ваші килимки чудові, малеча відразу захотіла по них тупцяти 🥰 А найбільше сподобались сфери, любить тепер на них балансувати)) Тож, у нас +1 розвага, коли вимикають світло 😅 Щиро вам дякую за консультацію! Гарних клієнтів 😘",
  },
  {
    id: 5,
    name: "Соломія",
    date: "01.12.2026",
    rating: 5,
    text: "Ортопедичні пазли дуже сподобались, дитина вже тупотить на них 💞 Якість чудова, кольори і форми гарні.",
  },
  {
    id: 6,
    name: "Женя",
    date: "05.12.2026",
    rating: 5,
    text: "Думала купувати їх вже на рік, але дуже прикольно їх давати дитині і для ручок. Тим більше він вже встає біля опори, тому чому б і ні.",
  },
];

const REVIEWS_PER_PAGE = 3;

export default function Reviews() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(reviews.length / REVIEWS_PER_PAGE);

  const startIndex = (currentPage - 1) * REVIEWS_PER_PAGE;

  const currentReviews = reviews.slice(
    startIndex,
    startIndex + REVIEWS_PER_PAGE
  );

  return (
    <section className={styles.section} id="reviews">
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>ВРАЖЕННЯ ПОКУПЦІВ</span>

          <h2 className={styles.title}>
            Відгуки про масажні килимки ORTEK
          </h2>

          <p className={styles.description}>
            Досвід та враження людей, які вже користуються
            масажними килимками.
          </p>
        </div>

        <div className={styles.grid}>
          {currentReviews.map((review) => (
            <article className={styles.card} key={review.id}>
              <div className={styles.cardHeader}>
                <div>
                  <h3 className={styles.name}>{review.name}</h3>
                  <span className={styles.date}>{review.date}</span>
                </div>

                <div
                  className={styles.rating}
                  aria-label={`Оцінка: ${review.rating} з 5`}
                >
                  {"★".repeat(review.rating)}
                </div>
              </div>

              <p className={styles.reviewText}>{review.text}</p>
            </article>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            className={styles.pagination}
            aria-label="Сторінки відгуків"
          >
            <button
              type="button"
              className={styles.arrow}
              onClick={() => setCurrentPage((page) => page - 1)}
              disabled={currentPage === 1}
            >
              ← Назад
            </button>

            <div className={styles.pages}>
              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  type="button"
                  key={page}
                  className={`${styles.pageButton} ${
                    currentPage === page ? styles.activePage : ""
                  }`}
                  onClick={() => setCurrentPage(page)}
                  aria-current={
                    currentPage === page ? "page" : undefined
                  }
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={styles.arrow}
              onClick={() => setCurrentPage((page) => page + 1)}
              disabled={currentPage === totalPages}
            >
              Далі →
            </button>
          </nav>
        )}
      </div>
    </section>
  );
}

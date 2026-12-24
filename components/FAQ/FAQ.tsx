"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQProps = {
  productQuestions?: FAQItem[];
};

// Загальні запитання для всіх товарів
const generalQuestions: FAQItem[] = [
  {
    question: "Чи підходить масажний килимок дітям і дорослим?",
    answer:
      "Килимки ORTEK призначені для дітей і дорослих. Під час вибору набору враховуйте вік, індивідуальні особливості та рекомендації фахівця, якщо вони потрібні.",
  },
  {
    question: "Як займатися на масажному килимку?",
    answer:
      "Килимок можна використовувати для рухливих ігор, ходьби та вправ для стоп. Інтенсивність і тривалість занять варто підбирати відповідно до віку та індивідуальних особливостей.",
  },
  {
    question: "Чи замінює масажний килимок консультацію або лікування?",
    answer:
      "Ні. Килимок можна використовувати як частину рухової активності та занять, але він не замінює консультацію лікаря, індивідуальні рекомендації чи призначене лікування.",
  },
  {
    question: "Який подарунок отримує покупець?",
    answer:
      "Кожен покупець отримує ілюстрований комплект карток із вправами у форматі PDF. Його можна зберегти на телефон, планшет або комп'ютер чи роздрукувати.",
  },
];

export default function FAQ({
  productQuestions = [],
}: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const questions = [
    ...generalQuestions,
    ...productQuestions,
  ];

  const toggleQuestion = (index: number) => {
    setOpenIndex((currentIndex) =>
      currentIndex === index ? null : index
    );
  };

  return (
    <section className={styles.section} id="faq">
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Є ЗАПИТАННЯ?</span>

          <h2 className={styles.title}>
            Часті запитання
          </h2>

          <p className={styles.description}>
            Зібрали відповіді на запитання, які можуть виникнути
            перед вибором масажного килимка.
          </p>
        </div>

        <div className={styles.list}>
          {questions.map((item, index) => {
            const isOpen = openIndex === index;
            const answerId = `faq-answer-${index}`;

            return (
              <div
                className={`${styles.item} ${
                  isOpen ? styles.itemOpen : ""
                }`}
                key={`${item.question}-${index}`}
              >
                <button
                  type="button"
                  className={styles.question}
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                >
                  <span>{item.question}</span>

                  <span
                    className={styles.icon}
                    aria-hidden="true"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className={styles.answer}
                    id={answerId}
                  >
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
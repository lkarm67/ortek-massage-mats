
"use client";

import { useState } from "react";
import styles from "./FAQ.module.css";

const questions = [
  {
    question: "Що входить до набору ORTEK MIX (6)?",
    answer:
      "Набір складається із шести пазлів із різними рельєфними поверхнями: Травка, Галька, Гриби, Їжачки, Шипи та Шишки. Розмір одного пазла — 26 × 26 см.",
  },
  {
    question: "Чим відрізняються поверхні пазлів?",
    answer:
      "У наборі є три рівні жорсткості. Травка, Галька та Гриби — м'які поверхні; Їжачки — середньої жорсткості; Шипи та Шишки — тверді. Різноманітність рельєфів допомагає урізноманітнити заняття.",
  },
  {
    question: "Чи підходить масажний килимок дітям і дорослим?",
    answer:
      "Килимки ORTEK призначені для дітей і дорослих. Під час вибору набору враховуйте особливості користувача та рекомендації фахівця, якщо вони потрібні.",
  },
  {
    question: "Як займатися на масажному килимку?",
    answer:
      "Можна використовувати килимок для рухливих ігор та вправ. На сторінці є відео з прикладами вправ, а до покупки додається подарунковий PDF-комплект ілюстрованих карток.",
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

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

            return (
              <div className={styles.item} key={index}>
                <button
                  type="button"
                  className={styles.question}
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span>{item.question}</span>

                  <span className={styles.icon} aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div
                    className={styles.answer}
                    id={`faq-answer-${index}`}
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

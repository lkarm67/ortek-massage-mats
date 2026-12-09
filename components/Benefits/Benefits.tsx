
import styles from "./Benefits.module.css";

const benefits = [
  {
    number: "01",
    title: "Різноманітні поверхні",
    description:
      "Рельєфні елементи створюють різні тактильні відчуття під час контакту зі стопами.",
    icon: "✳",
  },
  {
    number: "02",
    title: "Можливість комбінувати",
    description:
      "Елементи-пазли можна поєднувати між собою та створювати власні доріжки.",
    icon: "▦",
  },
  {
    number: "03",
    title: "Рух у формі гри",
    description:
      "Килимки можна використовувати для цікавих ігор, вправ і різноманітних занять.",
    icon: "↗",
  },
];

export default function Benefits() {
  return (
    <section className={styles.benefits} id="benefits">
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Чому ORTEK?</span>

          <h2>
            Простір для <span>руху та гри</span>
          </h2>

          <p>
            Масажні килимки-пазли — це можливість урізноманітнити
            повсякденну активність і познайомитися з різними поверхнями.
          </p>
        </div>

        <div className={styles.grid}>
          {benefits.map((benefit) => (
            <article className={styles.card} key={benefit.number}>
              <div className={styles.cardTop}>
                <span className={styles.number}>{benefit.number}</span>
                <span className={styles.icon} aria-hidden="true">
                  {benefit.icon}
                </span>
              </div>

              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

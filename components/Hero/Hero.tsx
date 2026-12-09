
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            Масажні килимки-пазли ORTEK
          </span>

          <h1>
            Більше руху.
            <br />
            Більше <span>відчуттів.</span>
            <br />
            Більше можливостей.
          </h1>

          <p className={styles.description}>
            Килимки-пазли з різними рельєфними поверхнями для руху,
            ігор та щоденної активності дітей і дорослих.
          </p>

          <div className={styles.actions}>
            <a href="#catalog" className={styles.primaryButton}>
              Переглянути каталог
              <span aria-hidden="true">→</span>
            </a>

            <a href="#benefits" className={styles.secondaryButton}>
              Дізнатися більше
            </a>
          </div>

          <div className={styles.note}>
            <span className={styles.noteDot}></span>
            Різні набори та рівні рельєфу
          </div>
        </div>

        <div className={styles.visual} aria-label="Декоративна ілюстрація масажних пазлів">
          <div className={styles.visualCircle}></div>

          <div className={styles.puzzleGrid}>
            <div className={`${styles.puzzle} ${styles.puzzleOne}`}>
              <span>●</span>
            </div>
            <div className={`${styles.puzzle} ${styles.puzzleTwo}`}>
              <span>〰</span>
            </div>
            <div className={`${styles.puzzle} ${styles.puzzleThree}`}>
              <span>✳</span>
            </div>
            <div className={`${styles.puzzle} ${styles.puzzleFour}`}>
              <span>•••</span>
            </div>
          </div>

          <div className={styles.visualCaption}>
            <span>ORTEK</span>
            <span>Різноманіття рельєфів</span>
          </div>
        </div>
      </div>
    </section>
  );
}

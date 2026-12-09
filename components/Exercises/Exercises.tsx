
import styles from "./Exercises.module.css";

export default function Exercises() {
  return (
    <section className={styles.section} id="exercises">
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.label}>Заняття вдома</span>

          <h2 className={styles.title}>
            Як займатися на масажному килимку?
          </h2>

          <p className={styles.description}>
            Повторюйте вправи разом із дитиною! У відео дитина
            демонструє послідовність вправ, а таймер допомагає
            орієнтуватися в тривалості їх виконання.
          </p>

          <p className={styles.description}>
            Увімкніть відео та виконуйте вправи одночасно з ним.
            На коробці з килимком також є QR-код, за допомогою
            якого можна швидко перейти до відео.
          </p>

          <p className={styles.note}>
            У відео показано комплекс на килимку з 10 пазлів.
            Кількість і рельєфи пазлів у різних наборах ORTEK
            можуть відрізнятися.
          </p>
        </div>

        <div className={styles.videoWrapper}>
          <iframe
            src="https://www.youtube.com/embed/JE4Gipsz0YQ?start=16"
            title="Комплекс вправ на масажному килимку ORTEK"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

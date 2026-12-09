
import styles from "./Header.module.css";

const navigation = [
  { label: "Переваги", href: "#benefits" },
  { label: "Каталог", href: "#catalog" },
  { label: "Як обрати", href: "#about" },
  { label: "Відгуки", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="#home" className={styles.logo} aria-label="ORTEK — на головну">
          <span className={styles.logoMark}>O</span>
          <span className={styles.logoText}>
            <strong>ORTEK</strong>
            <small>масажні килимки</small>
          </span>
        </a>

        <nav className={styles.nav} aria-label="Головна навігація">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#contacts" className={styles.headerButton}>
          Обрати килимок
        </a>
      </div>
    </header>
  );
}


import styles from "./Header.module.css";
import Image from "next/image";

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
        <Image
          src="/images/common/logo_header.png"
          alt="Logo"
          width={100}
          height={50}
          className={styles.logo}
          priority
        />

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

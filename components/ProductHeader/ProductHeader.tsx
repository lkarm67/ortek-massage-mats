"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./ProductHeader.module.css";

const navigation = [
  { label: "Про килимок", href: "#about" },
  { label: "Кому підходить", href: "#suitable" },
  { label: "Рельєфи", href: "#reliefs" },
  { label: "Характеристики", href: "#specifications" },
  { label: "Вправи", href: "#exercises" },
  { label: "Відгуки", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Оплата і доставка", href: "#payment" },
];

export default function ProductHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link
          href="/"
          className={styles.logoLink}
          aria-label="ORTEK — на головну"
          onClick={closeMenu}
        >
          <Image
            src="/images/common/logo_header.png"
            alt="ORTEK"
            width={100}
            height={50}
            className={styles.logo}
            priority
          />
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Закрити меню" : "Відкрити меню"}
          aria-expanded={isMenuOpen}
          aria-controls="product-navigation"
        >
          <span className={isMenuOpen ? styles.menuIconOpen : ""} />
          <span className={isMenuOpen ? styles.menuIconOpen : ""} />
          <span className={isMenuOpen ? styles.menuIconOpen : ""} />
        </button>

        <nav
          id="product-navigation"
          className={`${styles.nav} ${
            isMenuOpen ? styles.navOpen : ""
          }`}
          aria-label="Навігація товарної сторінки"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className={styles.headerButton}
            onClick={closeMenu}
          >
            Залишити заявку
          </a>
        </nav>
      </div>
    </header>
  );
}
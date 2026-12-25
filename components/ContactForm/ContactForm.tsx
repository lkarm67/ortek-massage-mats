
"use client";

import { useId, useState } from "react";
import type { SubmitEvent } from "react";
import { products } from "@/data/products";
import styles from "./ContactForm.module.css";

type ContactMethod = "telegram" | "viber" | "whatsapp";

type ContactFormProps = {
  initialProduct?: string;
};

export default function ContactForm({
  initialProduct = "",
}: ContactFormProps) {
  const formId = useId().replace(/:/g, "");

  const [name, setName] = useState("");
  const [product, setProduct] = useState(initialProduct);
  const [contactMethod, setContactMethod] =
    useState<ContactMethod>("telegram");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isPhoneMethod =
    contactMethod === "viber" || contactMethod === "whatsapp";

  const contactLabels: Record<ContactMethod, string> = {
    telegram: "Ваш Telegram",
    viber: "Ваш номер Viber",
    whatsapp: "Ваш номер WhatsApp",
  };

  const contactPlaceholders: Record<ContactMethod, string> = {
    telegram: "@username або t.me/username",
    viber: "50 123 45 67",
    whatsapp: "50 123 45 67",
  };

  const handleContactChange = (value: string) => {
    if (isPhoneMethod) {
      const digits = value.replace(/\D/g, "").slice(0, 9);
      setContact(digits ? `+380${digits}` : "");
    } else {
      setContact(value);
    }

    setMessage("");
  };

  const handleMethodChange = (method: ContactMethod) => {
    setContactMethod(method);
    setContact("");
    setMessage("");
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!name.trim()) {
      setIsError(true);
      setMessage("Будь ласка, введіть ваше ім'я.");
      return;
    }

    if (!product) {
      setIsError(true);
      setMessage("Будь ласка, оберіть товар.");
      return;
    }

    if (!contact.trim()) {
      setIsError(true);
      setMessage("Будь ласка, вкажіть контакт для зв'язку.");
      return;
    }

    if (
      email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      setIsError(true);
      setMessage("Перевірте правильність електронної пошти.");
      return;
    }

    if (isPhoneMethod && !/^\+380\d{9}$/.test(contact)) {
      setIsError(true);
      setMessage("Введіть повний номер телефону: +380XXXXXXXXX.");
      return;
    }

    if (
      contactMethod === "telegram" &&
      !/^(@[a-zA-Z0-9_]{5,32}|https?:\/\/t\.me\/[a-zA-Z0-9_]{5,32})$/.test(
        contact.trim()
      )
    ) {
      setIsError(true);
      setMessage("Введіть коректний нікнейм або посилання Telegram.");
      return;
    }

    const selectedProduct = products.find(
      (item) => item.slug === product
    );

    setIsSubmitting(true);
    setIsError(false);
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          product: selectedProduct?.name || product,
          contactMethod,
          contact: contact.trim(),
          email: email.trim(),
          comment: comment.trim(),
          marketingConsent,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Не вдалося надіслати заявку."
        );
      }

      setIsError(false);
      setMessage("Дякуємо! Вашу заявку успішно надіслано.");

      setName("");
      setProduct("");
      setContactMethod("telegram");
      setContact("");
      setEmail("");
      setComment("");
      setMarketingConsent(false);
    } catch (error) {
      setIsError(true);
      setMessage(
        error instanceof Error
          ? error.message
          : "Сталася помилка. Спробуйте ще раз."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className={styles.contactSection} id="contact">
      <div className={styles.container}>
        <div className={styles.heading}>
          <h2>Залиште заявку</h2>
          <p>
            Оберіть килимок і зручний спосіб зв&apos;язку.
            Ми відповімо вам найближчим часом.
          </p>
        </div>

        <form
          className={styles.form}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className={styles.field}>
            <label htmlFor={`${formId}-name`}>
              Ваше ім&apos;я *
            </label>
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Як до вас звертатися?"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setMessage("");
              }}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor={`${formId}-product`}>
              Оберіть товар *
            </label>
            <select
              id={`${formId}-product`}
              name="product"
              autoComplete="off"
              value={product}
              onChange={(e) => {
                setProduct(e.target.value);
                setMessage("");
              }}
              required
            >
              <option value="">Оберіть килимок</option>
              {products.map((item) => (
                <option key={item.id} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor={`${formId}-contactMethod`}>
              Як вам зручніше відповісти? *
            </label>
            <select
              id={`${formId}-contactMethod`}
              name="contactMethod"
              autoComplete="off"
              value={contactMethod}
              onChange={(e) =>
                handleMethodChange(e.target.value as ContactMethod)
              }
            >
              <option value="telegram">Telegram</option>
              <option value="viber">Viber</option>
              <option value="whatsapp">WhatsApp</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor={`${formId}-contact`}>
              {contactLabels[contactMethod]} *
            </label>

            {isPhoneMethod ? (
              <div className={styles.phoneInput}>
                <span className={styles.phonePrefix}>+380</span>
                <input
                  id={`${formId}-contact`}
                  name="contact"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder={contactPlaceholders[contactMethod]}
                  value={contact.startsWith("+380") ? contact.slice(4) : ""}
                  onChange={(e) => handleContactChange(e.target.value)}
                  required
                />
              </div>
            ) : (
              <input
                id={`${formId}-contact`}
                name="contact"
                type="text"
                autoComplete="off"
                placeholder={contactPlaceholders[contactMethod]}
                value={contact}
                onChange={(e) => handleContactChange(e.target.value)}
                required
              />
            )}
          </div>

          <div className={styles.field}>
            <label htmlFor={`${formId}-email`}>
              Електронна пошта (необов&apos;язково)
            </label>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setMessage("");
              }}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor={`${formId}-comment`}>
              Коментар до замовлення
            </label>
            <textarea
              id={`${formId}-comment`}
              name="comment"
              autoComplete="off"
              placeholder="Ваші запитання або побажання (необов'язково)"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
            />
          </div>

          <div className={styles.consentField}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="marketingConsent"
                checked={marketingConsent}
                onChange={(e) => setMarketingConsent(e.target.checked)}
              />
              <span>
                Хочу отримувати новини та спеціальні пропозиції ORTEK
                у Telegram, Viber або на електронну пошту.
              </span>
            </label>
            <p className={styles.consentNote}>
              Це необов&apos;язкова згода. Ви можете відкликати її будь-коли.
            </p>
          </div>

          {message && (
            <p
              className={`${styles.message} ${
                isError ? styles.error : styles.success
              }`}
              role="status"
              aria-live="polite"
            >
              {message}
            </p>
          )}

          <button
            className={styles.submitButton}
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Надсилаємо..." : "Надіслати заявку"}
          </button>

          <p className={styles.privacy}>
            * Обов&apos;язкові поля. Контактні дані використовуються
            для обробки вашої заявки.
          </p>
        </form>
      </div>
    </section>
  );
}

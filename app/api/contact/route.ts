
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const {
      name,
      product,
      contactMethod,
      contact,
      email,
      comment,
      marketingConsent,
    } = data;

    if (!name || !product || !contactMethod || !contact) {
      return NextResponse.json(
        { message: "Будь ласка, заповніть усі обов'язкові поля." },
        { status: 400 }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    const emailApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_EMAIL;

    if (!token || !chatId || !emailApiKey || !recipientEmail) {
      console.error("Missing environment variables.");

      return NextResponse.json(
        { message: "Помилка налаштування сервера." },
        { status: 500 }
      );
    }

    const contactMethodLabels: Record<string, string> = {
      telegram: "Telegram",
      viber: "Viber",
      whatsapp: "WhatsApp",
    };

    const message = [
      "🛍 Нова заявка з сайту ORTEK",
      "",
      `👤 Ім'я: ${name}`,
      `🧩 Товар: ${product}`,
      `📱 Спосіб зв'язку: ${contactMethodLabels[contactMethod] || contactMethod}`,
      `📞 Контакт: ${contact}`,
      `📧 Email: ${email || "Не вказано"}`,
      `💬 Коментар: ${comment || "Немає"}`,
      `📩 Згода на розсилку: ${marketingConsent ? "Так" : "Ні"}`,
    ].join("\n");

    // 1. Надсилання заявки в Telegram
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        }),
      }
    );

    const telegramData = await telegramResponse.json();

    if (!telegramResponse.ok || !telegramData.ok) {
      console.error("Telegram API error:", telegramData);

      return NextResponse.json(
        { message: "Не вдалося надіслати заявку в Telegram." },
        { status: 502 }
      );
    }

    // 2. Надсилання заявки на Gmail через Resend
    const { data: emailData, error: emailError } =
      await resend.emails.send({
        from: "ORTEK Заявки <onboarding@resend.dev>",
        to: [recipientEmail],
        subject: `Нова заявка ORTEK — ${name}`,
        text: message,
      });

    if (emailError) {
      console.error("Resend API error:", emailError);

      return NextResponse.json(
        {
          message:
            "Заявку отримано в Telegram, але не вдалося надіслати її на email.",
        },
        { status: 502 }
      );
    }

    console.log("Email sent:", emailData?.id);

    // 3. Збереження заявки в Google Таблиці
    const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;
    const ortekSecret = process.env.ORTEK_SECRET;

    if (!googleScriptUrl || !ortekSecret) {
      console.error("Google Sheets environment variables are missing.");
    } else {
      try {
        const sheetsResponse = await fetch(googleScriptUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            secret: ortekSecret,
            name,
            product,
            contactMethod: contactMethodLabels[contactMethod] || contactMethod,
            contactValue: contact,
            email: email || "",
            comment: comment || "",
            marketingConsent: Boolean(marketingConsent),
          }),
          cache: "no-store",
        });

        const responseText = await sheetsResponse.text();

        let sheetsData;

        try {
          sheetsData = JSON.parse(responseText);
        } catch {
          throw new Error("Google Apps Script повернув не JSON-відповідь.");
        }

        if (!sheetsResponse.ok || !sheetsData.success) {
          throw new Error(
            sheetsData.message || "Не вдалося зберегти заявку в таблиці."
          );
        }

        console.log("Google Sheets: заявка успішно збережена.");
      } catch (sheetsError) {
        console.error("Google Sheets error:", sheetsError);
      }
    }

    // Навіть якщо таблиця тимчасово недоступна,
    // успішно отримані Telegram і Gmail заявки не вважаємо невдалими.
    return NextResponse.json(
      {
        message: "Заявку успішно надіслано!",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);

    return NextResponse.json(
      { message: "Сталася помилка. Спробуйте пізніше." },
      { status: 500 }
    );
  }
}

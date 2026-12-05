// Legal pages: /privacy/ and /delete-account/ (Google Play requires both URLs).
// Every claim here matches what the app and server actually store — see
// ../docs/product/domain.md and server/prisma/schema.prisma. Review with the owner before changing.
import { siteConfig } from "@/config/site";

import type { Locale } from ".";

export interface LegalDoc {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: { title: string; paragraphs: string[] }[];
}

const email = siteConfig.contactEmail;
const bot = "@offical189bot";

const uz: Record<"privacy" | "deleteAccount", LegalDoc> = {
  privacy: {
    title: "Maxfiylik siyosati",
    description:
      "189 ilovasi qanday ma’lumotlarni yig‘adi, nima uchun ishlatadi va ularni qanday o‘chirish mumkin.",
    updated: "Oxirgi yangilanish: 3-oktabr, 2026",
    intro:
      "Bu siyosat 189 mobil ilovasi va 189ball.uz sayti (keyingi o‘rinlarda — «189», «biz») foydalanuvchilarning ma’lumotlarini qanday yig‘ishi, ishlatishi va himoya qilishini tushuntiradi.",
    sections: [
      {
        title: "Qanday ma’lumotlarni yig‘amiz",
        paragraphs: [
          "Hisob: Telegram orqali kirganingizda Telegram ID, telefon raqamingiz, ismingiz, Telegram username va profil rasmingiz.",
          "Profil: o‘zingiz kiritgan bio, maqsadli universitet va fakultet, qiziqqan fanlaringiz, ilova tili va bildirishnoma sozlamalari.",
          "Testlar va musobaqalar: javoblaringiz, natijalaringiz, musobaqalardagi ishtirok va o‘rinlaringiz.",
          "To‘lovlar: balans tarixi, to‘ldirish summasi va siz yuklagan to‘lov cheki rasmi. Karta raqami yoki karta ma’lumotlarini so‘ramaymiz va saqlamaymiz.",
          "Do‘stlar va chat: do‘stlik so‘rovlari, bloklashlar, yuborgan xabarlaringiz va shikoyatlar.",
          "Qurilma: qurilma nomi, operatsion tizim, ilova versiyasi, kirishdagi IP manzil va push-bildirishnoma tokeni.",
          "Diagnostika: ilova xatolari haqidagi hisobotlar (Firebase Crashlytics) va ilovadan foydalanish statistikasi (Firebase Analytics).",
        ],
      },
      {
        title: "Ma’lumotlar nima uchun ishlatiladi",
        paragraphs: [
          "Hisobingizni yaratish va unga kirish, test va musobaqalarni o‘tkazish, natija va reytingni hisoblash, balans va to‘lovlarni yuritish.",
          "Bildirishnomalar yuborish (push va Telegram bot orqali): musobaqa eslatmalari, to‘lov holati, yangi testlar. Har bir turini ilova sozlamalarida o‘chirishingiz mumkin.",
          "Halollikni ta’minlash: sovrinli musobaqalarda bitta telefon raqamiga bitta hisob.",
          "Xatolarni tuzatish va ilovani yaxshilash.",
        ],
      },
      {
        title: "Kim ko‘radi",
        paragraphs: [
          "Profilingiz (ism, username, rasm, bio, natijalar) ilovaning boshqa foydalanuvchilariga ko‘rinadi. Telefon raqamingiz va javoblaringiz boshqa foydalanuvchilarga hech qachon ko‘rsatilmaydi.",
          "Chat xabarlaringizni faqat suhbatdoshingiz ko‘radi. Administratorlar faqat shikoyat qilingan xabarlarni ko‘radi.",
          "Xizmat ko‘rsatuvchilar: Google Firebase (push-bildirishnomalar, xatolik hisobotlari, statistika) va Telegram (kirish va bot xabarlari).",
          "Ma’lumotlaringizni sotmaymiz va reklama uchun uchinchi tomonlarga bermaymiz. Qonun talab qilgan hollarda vakolatli organlarga taqdim etilishi mumkin.",
        ],
      },
      {
        title: "Saqlash va himoya",
        paragraphs: [
          "Ma’lumotlar hisobingiz faol ekan saqlanadi. Hisobni o‘chirishni so‘rasangiz, 30 kun ichida o‘chiriladi; to‘lov yozuvlari qonun talab qilgan muddat davomida saqlanadi.",
          "Ilova va server o‘rtasidagi aloqa HTTPS orqali shifrlanadi.",
        ],
      },
      {
        title: "Huquqlaringiz",
        paragraphs: [
          "Profil ma’lumotlarini ilovada o‘zingiz o‘zgartirishingiz, bildirishnomalarni o‘chirishingiz va hisobingizni o‘chirishni so‘rashingiz mumkin — «Hisobni o‘chirish» sahifasiga qarang.",
        ],
      },
      {
        title: "Bolalar",
        paragraphs: [
          "189 abituriyentlar uchun mo‘ljallangan va 13 yoshdan kichik bolalar uchun emas. Bunday bolaning ma’lumoti yig‘ilganini bilsak, uni o‘chiramiz.",
        ],
      },
      {
        title: "O‘zgarishlar va aloqa",
        paragraphs: [
          "Siyosat o‘zgarsa, yangi tahrir shu sahifada e’lon qilinadi.",
          `Savollar bo‘yicha: ${email} yoki Telegram bot ${bot}.`,
        ],
      },
    ],
  },
  deleteAccount: {
    title: "Hisobni o‘chirish",
    description:
      "189 hisobingizni va unga bog‘liq ma’lumotlarni o‘chirishni qanday so‘rash mumkin.",
    updated: "Oxirgi yangilanish: 3-oktabr, 2026",
    intro:
      "189 hisobingizni va unga bog‘liq ma’lumotlarni istalgan vaqtda o‘chirishni so‘rashingiz mumkin.",
    sections: [
      {
        title: "Qanday so‘rash kerak",
        paragraphs: [
          `Hisobingizga ulangan Telegram akkauntdan ${bot} botiga «Hisobimni o‘chiring» deb yozing. Shu Telegram akkaunt orqali kirganingiz uchun egasi ekaningiz tasdiqlanadi.`,
          `Telegram’dan foydalana olmasangiz, ${email} manziliga ilovadagi username va telefon raqamingizni yozib xat yuboring.`,
          "So‘rov 30 kun ichida bajariladi va natijasi xabar qilinadi.",
        ],
      },
      {
        title: "Nima o‘chiriladi",
        paragraphs: [
          "Profil: ism, username, telefon raqami, Telegram ID, rasm, bio, universitet va qiziqishlar.",
          "Test natijalari, musobaqa ishtiroki, do‘stlar, bloklar, chat xabarlari, qurilmalar va kirish sessiyalari.",
        ],
      },
      {
        title: "Nima saqlanib qoladi",
        paragraphs: [
          "To‘lov va balans yozuvlari qonun talab qilgan muddat davomida, sizga bog‘lanmagan holda saqlanadi.",
          "Hisob o‘chirilganda undagi balans ham bekor bo‘ladi va qaytarilmaydi.",
        ],
      },
    ],
  },
};

const ru: typeof uz = {
  privacy: {
    title: "Политика конфиденциальности",
    description:
      "Какие данные собирает приложение 189, зачем они нужны и как их удалить.",
    updated: "Последнее обновление: 3 октября 2026",
    intro:
      "Эта политика объясняет, как мобильное приложение 189 и сайт 189ball.uz (далее — «189», «мы») собирают, используют и защищают данные пользователей.",
    sections: [
      {
        title: "Какие данные мы собираем",
        paragraphs: [
          "Аккаунт: при входе через Telegram — Telegram ID, номер телефона, имя, username в Telegram и фото профиля.",
          "Профиль: указанные вами био, целевой университет и факультет, интересующие предметы, язык приложения и настройки уведомлений.",
          "Тесты и соревнования: ваши ответы, результаты, участие и места в соревнованиях.",
          "Платежи: история баланса, сумма пополнения и загруженное вами фото чека. Номер карты и данные карты мы не запрашиваем и не храним.",
          "Друзья и чат: заявки в друзья, блокировки, отправленные сообщения и жалобы.",
          "Устройство: название устройства, операционная система, версия приложения, IP-адрес при входе и токен push-уведомлений.",
          "Диагностика: отчёты об ошибках приложения (Firebase Crashlytics) и статистика использования (Firebase Analytics).",
        ],
      },
      {
        title: "Зачем используются данные",
        paragraphs: [
          "Создание аккаунта и вход, проведение тестов и соревнований, подсчёт результатов и рейтинга, ведение баланса и платежей.",
          "Отправка уведомлений (push и Telegram-бот): напоминания о соревнованиях, статус платежей, новые тесты. Каждый тип можно отключить в настройках приложения.",
          "Честность: в соревнованиях с призами — один аккаунт на один номер телефона.",
          "Исправление ошибок и улучшение приложения.",
        ],
      },
      {
        title: "Кто видит данные",
        paragraphs: [
          "Ваш профиль (имя, username, фото, био, результаты) виден другим пользователям приложения. Номер телефона и ваши ответы никогда не показываются другим пользователям.",
          "Сообщения в чате видит только собеседник. Администраторы видят только сообщения, на которые пожаловались.",
          "Поставщики услуг: Google Firebase (push-уведомления, отчёты об ошибках, статистика) и Telegram (вход и сообщения бота).",
          "Мы не продаём данные и не передаём их третьим лицам для рекламы. В случаях, предусмотренных законом, данные могут быть переданы уполномоченным органам.",
        ],
      },
      {
        title: "Хранение и защита",
        paragraphs: [
          "Данные хранятся, пока аккаунт активен. По запросу на удаление аккаунт удаляется в течение 30 дней; записи о платежах хранятся в течение срока, установленного законом.",
          "Связь между приложением и сервером шифруется по HTTPS.",
        ],
      },
      {
        title: "Ваши права",
        paragraphs: [
          "Вы можете сами изменить данные профиля в приложении, отключить уведомления и запросить удаление аккаунта — см. страницу «Удаление аккаунта».",
        ],
      },
      {
        title: "Дети",
        paragraphs: [
          "189 предназначено для абитуриентов и не предназначено для детей младше 13 лет. Если мы узнаем, что собрали данные такого ребёнка, мы их удалим.",
        ],
      },
      {
        title: "Изменения и контакты",
        paragraphs: [
          "При изменении политики новая редакция публикуется на этой странице.",
          `По вопросам: ${email} или Telegram-бот ${bot}.`,
        ],
      },
    ],
  },
  deleteAccount: {
    title: "Удаление аккаунта",
    description:
      "Как удалить аккаунт 189: запрос через Telegram-бота или по почте, какие данные удаляются и что сохраняется по закону.",
    updated: "Последнее обновление: 3 октября 2026",
    intro:
      "Вы можете в любой момент запросить удаление аккаунта 189 и связанных с ним данных.",
    sections: [
      {
        title: "Как запросить",
        paragraphs: [
          `Напишите боту ${bot} «Удалите мой аккаунт» из Telegram-аккаунта, привязанного к 189. Так как вы входите через этот Telegram-аккаунт, это подтверждает, что аккаунт ваш.`,
          `Если Telegram недоступен, напишите на ${email}, указав username в приложении и номер телефона.`,
          "Запрос выполняется в течение 30 дней, о результате мы сообщим.",
        ],
      },
      {
        title: "Что удаляется",
        paragraphs: [
          "Профиль: имя, username, номер телефона, Telegram ID, фото, био, университет и интересы.",
          "Результаты тестов, участие в соревнованиях, друзья, блокировки, сообщения чата, устройства и сессии входа.",
        ],
      },
      {
        title: "Что сохраняется",
        paragraphs: [
          "Записи о платежах и балансе хранятся в течение срока, установленного законом, без привязки к вам.",
          "При удалении аккаунта баланс на нём аннулируется и не возвращается.",
        ],
      },
    ],
  },
};

export const legal: Record<Locale, typeof uz> = { uz, ru };

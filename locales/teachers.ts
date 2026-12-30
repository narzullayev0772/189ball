import type { Locale } from "./index";

// Page text of /ustoz/ (teacher mode). Every claim is what the app's teacher mode does.
// App terms match mobile/lib/l10n/intl_{uz,ru}.arb.

// The packages on sale, in so‘m. `featured` is the one we recommend.
export const teacherPlans = [
  { id: "m3", months: 3, price: 210_000, featured: false },
  { id: "m6", months: 6, price: 350_000, featured: true },
  { id: "m12", months: 12, price: 600_000, featured: false },
] as const;

export type TeacherPlanId = (typeof teacherPlans)[number]["id"];

// Screenshots: public/ustoz/<locale>/<name>.webp, rendered from the app with made-up names.
export type TeacherShot =
  "today" | "mark" | "parent" | "payments" | "report" | "auto";

const uz = {
  meta: {
    title: "Repetitorlar uchun ilova: davomat va to‘lovlar",
    description:
      "Davomatni belgilang, qarzdorlarni ko‘ring, ota-onaga xabar Telegram orqali o‘zi boradi. Repetitorlar uchun 189 Ustoz rejimi, 210 000 so‘mdan.",
  },
  breadcrumb: "Ustozlar uchun",
  eyebrow: "Repetitorlar uchun",
  title: "Kim keldi, kim qarzdor, kim qanday o‘qiyapti",
  description:
    "189 Ustoz rejimi davomat, to‘lov va natijalarni bitta joyda yuritadi. Dars qoldirilsa yoki to‘lov kechiksa, ota-onaga xabar Telegram orqali o‘zi boradi.",
  ctaPlans: "Paketni tanlash",
  ctaHow: "Qanday ishlaydi",
  sample: "Skrinshotlar ilovadan olingan, ismlar va summalar namuna.",
  featuresTitle: "Bir dars kuni ilovada shunday o‘tadi",
  features: [
    {
      shot: "mark" as TeacherShot,
      title: "Davomat bir necha bosishda",
      text: "Boshida hamma «Keldi» deb turadi. Faqat kelmagan yoki kechikkan o‘quvchini bosasiz va saqlaysiz.",
      points: [
        "Internet bo‘lmasa ham belgilaysiz, keyin o‘zi yuboriladi",
        "Dars bekor bo‘lsa yoki qo‘shimcha dars bo‘lsa, alohida belgilanadi",
        "Ketma-ket 2 dars kelmagan o‘quvchi «E’tibor kerak» ro‘yxatida chiqadi",
      ],
      alt: "Davomat ekrani: o‘quvchilar ro‘yxati, Keldi, Kelmadi va Kechikdi belgilari",
    },
    {
      shot: "auto" as TeacherShot,
      title: "Ota-onaga xabar o‘zi boradi",
      text: "«Kelmadi» xabari davomat saqlangandan 10 daqiqa keyin ketadi. Adashgan bo‘lsangiz, shu vaqt ichida tuzatasiz.",
      points: [
        "Test natijasi, qabul qilingan to‘lov va yakshanba kungi haftalik hisobot",
        "Har bir xabar turini guruh bo‘yicha o‘chirib qo‘yish mumkin",
        "21:00 dan 08:00 gacha xabar ketmaydi, ertalabga qoladi",
      ],
      alt: "Avtomatik xabarlar ekrani: ota-onaga va o‘quvchiga boradigan xabarlar ro‘yxati",
    },
    {
      shot: "payments" as TeacherShot,
      title: "Pulni siz emas, ilova eslatadi",
      text: "Kim qancha qarzdorligi va necha kun kechikkani bitta ro‘yxatda. Eslatma ota-onaga to‘lov kunidan 3 kun oldin, o‘sha kuni va 3 kun keyin boradi.",
      points: [
        "Qisman to‘lov, avans, chegirma va jarima hisobga olinadi",
        "O‘quvchi tanaffus qilsa, oylik hisobini muzlatib qo‘yasiz",
        "Kerak bo‘lsa, eslatmani bir bosishda o‘zingiz yuborasiz",
      ],
      alt: "To‘lovlar ekrani: yig‘ilgan summa, umumiy qarz va qarzdorlar ro‘yxati",
    },
    {
      shot: "parent" as TeacherShot,
      title: "Ota-ona farzandining holatini ko‘radi",
      text: "To‘lov, davomat va test natijalari ota-onaning 189 ilovasida turadi. «Bolam boryaptimi?» degan savolga javob tayyor.",
      points: [
        "Ota-ona havola orqali ulanadi, siz so‘rovni qabul qilasiz",
        "Bitta o‘quvchiga 3 tagacha ota-ona ulanadi",
        "Telegram’i yo‘q oila uchun ilova SMS matnini tayyorlab beradi",
      ],
      alt: "Ota-ona ko‘radigan ekran: to‘lov, davomat va test natijalari",
    },
    {
      shot: "report" as TeacherShot,
      title: "Oy yakuni bitta Excel faylda",
      text: "Qancha yig‘ildi, qancha qarz qoldi, nechta o‘quvchi keldi va ketdi. Davomat, natijalar va to‘lovlar faylini bir bosishda yuklab olasiz.",
      points: [
        "Qog‘oz test ballarini kiritasiz yoki guruhga bepul 189 testini berasiz",
        "Guruh reytingi va eng ko‘p xato qilingan 5 savol",
        "Har bir o‘quvchi hisobotini ota-onasiga ulashasiz",
      ],
      alt: "Oylik hisobot ekrani: yig‘ilgan summa, qarz va guruhlar",
    },
  ],
  plansTitle: "Paketni tanlang",
  plansText:
    "Uchala paketda ham barcha imkoniyatlar ochiq, farqi faqat muddatda. Ota-ona va o‘quvchilar ulanishi bepul. Hozircha ilova Android telefonlar uchun.",
  recommended: "Tavsiya qilamiz",
  currency: "so‘m",
  plans: {
    m3: {
      name: "3 oylik",
      perMonth: "oyiga 70 000 so‘m",
      note: "Bitta chorak uchun",
      button: "3 oylikni olish",
      message:
        "Assalomu alaykum! 189 Ustoz rejimining 3 oylik paketini olmoqchiman (210 000 so‘m).",
    },
    m6: {
      name: "6 oylik",
      perMonth: "oyiga taxminan 58 000 so‘m",
      note: "1-oy tekin: 5 oy × 70 000 so‘m",
      button: "6 oylikni olish",
      message:
        "Assalomu alaykum! 189 Ustoz rejimining 6 oylik paketini olmoqchiman (350 000 so‘m, 1-oy tekin).",
    },
    m12: {
      name: "1 yillik",
      perMonth: "oyiga 50 000 so‘m",
      note: "Butun yil uchun, oyiga eng arzoni",
      button: "1 yillikni olish",
      message:
        "Assalomu alaykum! 189 Ustoz rejimining 1 yillik paketini olmoqchiman (600 000 so‘m).",
    },
  } satisfies Record<TeacherPlanId, PlanText>,
  buyTitle: "Sotib olish tartibi",
  buySteps: [
    {
      title: "Paket tugmasini bosing",
      text: "Telegram ochiladi. Xabar o‘zi yozilmasa, qaysi paket kerakligini yozing.",
    },
    {
      title: "Kartaga o‘tkazing",
      text: "Karta raqamini Telegramda yuboramiz. To‘lovdan keyin chekni shu suhbatga tashlaysiz.",
    },
    {
      title: "Login va parolni oling",
      text: "To‘lov tasdiqlangach, login, parol va Android uchun ilova faylini (APK) Telegramda yuboramiz.",
    },
    {
      title: "Guruhni oching",
      text: "O‘quvchilar ismini ro‘yxat qilib joylaysiz va ota-onalarga havolani yuborasiz.",
    },
  ],
  faqTitle: "Ustozlar so‘raydigan savollar",
  faq: [
    {
      question: "Ilovani qayerdan yuklab olaman?",
      answer:
        "Hozircha ilova Android telefonlar uchun: APK faylini to‘lovdan keyin Telegramda yuboramiz. Google Play va App Store’da tez orada chiqadi. iPhone ishlatsangiz, sotib olishdan oldin bizga yozing.",
    },
    {
      question: "O‘quvchilar to‘lovi ilova orqali o‘tadimi?",
      answer:
        "Yo‘q. Pulni o‘quvchidan o‘zingiz olasiz va ilovada belgilaysiz. Ilova qarz, avans va tarixni hisoblab boradi.",
    },
    {
      question: "Ota-ona ilovani o‘rnatishi shartmi?",
      answer:
        "Xabar olish uchun shart emas: ota-ona havola orqali ulanadi va xabarlarni Telegramda oladi. To‘lov, davomat va natijalar ekranini 189 ilovasida ko‘radi.",
    },
    {
      question: "Ota-onada Telegram bo‘lmasa-chi?",
      answer:
        "Ilova SMS matnini tayyorlab beradi, uni o‘z telefoningizdan yuborasiz.",
    },
    {
      question: "Davomatni xato belgilasam nima bo‘ladi?",
      answer:
        "10 daqiqa ichida tuzatsangiz, «Kelmadi» xabari ketmaydi. Keyinroq tuzatsangiz, ota-onaga to‘g‘rilangan holat yuboriladi.",
    },
    {
      question: "Guruhga qanday testlar bera olaman?",
      answer:
        "Hozircha 189’dagi bepul testlarni. O‘zingizning qog‘oz testlaringiz ballarini ham kiritishingiz mumkin.",
    },
    {
      question: "Obuna tugasa, ma’lumotlarim o‘chib ketadimi?",
      answer:
        "Yo‘q. Guruhlar, davomat va to‘lovlar saqlanadi, faqat avtomatik xabarlar to‘xtaydi. Obunani uzaytirsangiz, hammasi joyida bo‘ladi.",
    },
  ],
  ctaTitle: "Birinchi guruhingizni oching",
  ctaButton: "Telegramda yozish",
  ctaMessage: "Assalomu alaykum! 189 Ustoz rejimi haqida savolim bor.",
  footerLink: "Ustozlar uchun",
};

interface PlanText {
  name: string;
  perMonth: string;
  note: string;
  button: string;
  // Draft opened in Telegram.
  message: string;
}

export type TeachersText = typeof uz;

const ru: TeachersText = {
  meta: {
    title: "Приложение для репетиторов: посещаемость и оплаты",
    description:
      "Отмечайте посещаемость, смотрите должников, а родителям сообщения уходят сами в Telegram. Режим учителя 189 для репетиторов, от 210 000 сумов.",
  },
  breadcrumb: "Учителям",
  eyebrow: "Для репетиторов",
  title: "Кто пришёл, кто должен, кто как учится",
  description:
    "Режим учителя в 189 ведёт посещаемость, оплаты и результаты в одном месте. Если ученик пропустил урок или оплата просрочена, родитель сам получит сообщение в Telegram.",
  ctaPlans: "Выбрать пакет",
  ctaHow: "Как это работает",
  sample: "Скриншоты из приложения, имена и суммы для примера.",
  featuresTitle: "Так проходит учебный день в приложении",
  features: [
    {
      shot: "mark",
      title: "Посещаемость в несколько касаний",
      text: "Сначала у всех стоит «Был(а)». Нажмите только на тех, кто не пришёл или опоздал, и сохраните.",
      points: [
        "Можно отмечать без интернета, отметки уйдут позже сами",
        "Отменённый и дополнительный урок отмечаются отдельно",
        "Ученик с двумя пропусками подряд попадает в список «Требует внимания»",
      ],
      alt: "Экран посещаемости: список учеников с отметками «Был(а)», «Не был(а)» и «Опоздал(а)»",
    },
    {
      shot: "auto",
      title: "Сообщения родителям уходят сами",
      text: "Сообщение о пропуске уходит через 10 минут после сохранения. Если ошиблись, за это время можно исправить.",
      points: [
        "Результат теста, принятая оплата и недельный отчёт по воскресеньям",
        "Каждый вид сообщений можно отключить для группы",
        "С 21:00 до 08:00 сообщения не уходят, отправятся утром",
      ],
      alt: "Экран автоматических сообщений родителям и ученикам",
    },
    {
      shot: "payments",
      title: "Об оплате напоминает приложение, а не вы",
      text: "Кто сколько должен и на сколько дней просрочил, видно в одном списке. Напоминание приходит родителю за 3 дня до срока, в день оплаты и через 3 дня.",
      points: [
        "Учитываются частичная оплата, аванс, скидка и штраф",
        "Если ученик делает перерыв, начисления можно заморозить",
        "При необходимости отправьте напоминание сами одним нажатием",
      ],
      alt: "Экран оплат: собранная сумма, общий долг и список должников",
    },
    {
      shot: "parent",
      title: "Родитель видит, как учится ребёнок",
      text: "Оплата, посещаемость и результаты тестов на экране родителя в приложении 189. На вопрос «Ходит ли мой ребёнок?» ответ уже есть.",
      points: [
        "Родитель подключается по ссылке, вы принимаете запрос",
        "К одному ученику подключаются до 3 родителей",
        "Для семьи без Telegram приложение подготовит текст SMS",
      ],
      alt: "Экран родителя: оплата, посещаемость и результаты тестов",
    },
    {
      shot: "report",
      title: "Итоги месяца в одном файле Excel",
      text: "Сколько собрано, сколько долга осталось, сколько учеников пришло и ушло. Файл с посещаемостью, результатами и оплатами скачивается одним нажатием.",
      points: [
        "Вносите баллы бумажных тестов или задавайте группе бесплатный тест 189",
        "Рейтинг группы и 5 вопросов, где ошиблись чаще всего",
        "Отчёт по каждому ученику можно отправить родителям",
      ],
      alt: "Экран отчёта за месяц: собранная сумма, долг и группы",
    },
  ],
  plansTitle: "Выберите пакет",
  plansText:
    "Во всех трёх пакетах открыты все возможности, отличается только срок. Для родителей и учеников подключение бесплатное. Пока приложение только для Android.",
  recommended: "Рекомендуем",
  currency: "сумов",
  plans: {
    m3: {
      name: "3 месяца",
      perMonth: "70 000 сумов в месяц",
      note: "На одну четверть",
      button: "Взять 3 месяца",
      message:
        "Здравствуйте! Хочу взять пакет режима учителя 189 на 3 месяца (210 000 сумов).",
    },
    m6: {
      name: "6 месяцев",
      perMonth: "примерно 58 000 сумов в месяц",
      note: "1-й месяц бесплатно: 5 мес. × 70 000 сумов",
      button: "Взять 6 месяцев",
      message:
        "Здравствуйте! Хочу взять пакет режима учителя 189 на 6 месяцев (350 000 сумов, 1-й месяц бесплатно).",
    },
    m12: {
      name: "1 год",
      perMonth: "50 000 сумов в месяц",
      note: "На весь год, самая низкая цена за месяц",
      button: "Взять 1 год",
      message:
        "Здравствуйте! Хочу взять пакет режима учителя 189 на 1 год (600 000 сумов).",
    },
  },
  buyTitle: "Как купить",
  buySteps: [
    {
      title: "Нажмите кнопку пакета",
      text: "Откроется Telegram. Если сообщение не подставилось, напишите, какой пакет нужен.",
    },
    {
      title: "Переведите на карту",
      text: "Номер карты пришлём в Telegram. После оплаты отправьте чек в этот же чат.",
    },
    {
      title: "Получите логин и пароль",
      text: "Когда оплата подтвердится, пришлём в Telegram логин, пароль и файл приложения для Android (APK).",
    },
    {
      title: "Создайте группу",
      text: "Вставьте имена учеников списком и отправьте родителям ссылку.",
    },
  ],
  faqTitle: "Что спрашивают учителя",
  faq: [
    {
      question: "Где скачать приложение?",
      answer:
        "Пока приложение работает на телефонах Android: файл APK пришлём в Telegram после оплаты. В Google Play и App Store оно скоро появится. Если у вас iPhone, напишите нам до покупки.",
    },
    {
      question: "Ученики платят через приложение?",
      answer:
        "Нет. Деньги вы получаете от ученика сами и отмечаете в приложении. Оно считает долг, аванс и ведёт историю.",
    },
    {
      question: "Родителю обязательно ставить приложение?",
      answer:
        "Для сообщений не нужно: родитель подключается по ссылке и получает их в Telegram. Экран с оплатой, посещаемостью и результатами открывается в приложении 189.",
    },
    {
      question: "А если у родителя нет Telegram?",
      answer:
        "Приложение подготовит текст SMS, вы отправите его со своего телефона.",
    },
    {
      question: "Что будет, если я ошибусь в посещаемости?",
      answer:
        "Если исправить в течение 10 минут, сообщение о пропуске не уйдёт. Если позже, родитель получит исправленный статус.",
    },
    {
      question: "Какие тесты можно задавать группе?",
      answer:
        "Пока бесплатные тесты 189. Баллы своих бумажных тестов тоже можно вносить.",
    },
    {
      question: "Если подписка закончится, данные удалятся?",
      answer:
        "Нет. Группы, посещаемость и оплаты сохранятся, остановятся только автоматические сообщения. После продления всё будет на месте.",
    },
  ],
  ctaTitle: "Создайте свою первую группу",
  ctaButton: "Написать в Telegram",
  ctaMessage: "Здравствуйте! У меня вопрос о режиме учителя 189.",
  footerLink: "Учителям",
};

export const teachers: Record<Locale, TeachersText> = { uz, ru };

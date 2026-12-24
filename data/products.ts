
export type Product = {
  id: number;
  slug: string;

  // Основна інформація
  name: string;
  subtitle: string;
  price: number;
  description: string;
  image: string;
  gallery: string[];

  // Зображення для окремих секцій товарної сторінки
  sectionImages?: {
    about?: string;
    effects?: string;
    package?: string[];
    recommendations?: string;
    additionalInfo?: string;
  };

  // Переваги
  benefits: {
    title: string;
    description: string;
  }[];

  // Властивості та вплив
  effects: string[];

  // Показання до застосування
  indications: {
    title: string;
    description: string;
  }[];

  // Рельєфи пазлів
  reliefs: {
    hardness: "soft" | "medium" | "hard";
    name: string;
    image: string;
  }[];

  // Технічні характеристики
  specifications: {
    brand: string;
    material: string;
    moduleSize: string;
    weight: string;
    packageSize: string;
    country: string;
    warranty: string;
  };

  // Комплектація
  packageContents: string[];

  // Комплекс вправ
  exercises: {
    name: string;
    duration?: string;
    repetitions?: string;
  }[];

  // Відеотренування
  video: {
    url: string;
    title: string;
  };

  // Рекомендації щодо занять
  usageRecommendations: string[];

  // Протипоказання
  contraindications: string[];

    // Індивідуальні запитання та відповіді про товар
  faq?: {
    question: string;
    answer: string;
  }[];

  // Додаткова інформація
  additionalInfo: string[];

  // Інші товари
  relatedProducts: string[];

  // SEO
  seo: {
    title: string;
    description: string;
  };
};

export const products: Product[] = [
  {
    id: 1,
    slug: "ortek-pazly-miks-6",

    // Основна інформація
    name: 'Масажний килимок ORTEK «Пазли Мікс» — 6 елементів',

    subtitle:
      "Різноманітні рельєфи для масажу стоп, тактильної стимуляції та рухливих вправ.",

    price: 1280,

    description:
      "Масажний килимок ORTEK складається із шести пазлів із різними рельєфними поверхнями. Допомагає урізноманітнити щоденну рухову активність дітей і дорослих, поєднуючи масаж стоп із цікавими вправами.",

    image: "/images/products/ortek-mix-6/main.webp",

    gallery: [],

    // Зображення секцій
    sectionImages: {
      about:
        "/images/products/ortek-mix-6/6-pazzles-round.webp",

      effects:
        "/images/products/ortek-mix-6/ortek-6-child-legs.jpg",

      package: [
        "/images/products/ortek-mix-6/box-face.webp",
        "/images/products/ortek-mix-6/box-back.webp",
      ],

      recommendations:
        "/images/products/ortek-mix-6/girl-6-pazzles.jpg",

      additionalInfo:
        "/images/products/ortek-mix-6/pazzles-stack.webp",
    },

    // Переваги
    benefits: [
      {
        title: "Різноманітність рельєфів",
        description:
          "Пазли мають різні рельєфні поверхні та відрізняються за відчуттями під час контакту зі стопами.",
      },
      {
        title: "Три рівні твердості",
        description:
          "М'які, середні та тверді рельєфи дозволяють комбінувати різні відчуття під час занять.",
      },
      {
        title: "Модульна конструкція",
        description:
          "Шість окремих пазлів можна з'єднувати між собою, створюючи масажну доріжку.",
      },
      {
        title: "Для дітей і дорослих",
        description:
          "Килимок можна використовувати для рухливих ігор, вправ для стоп і тренування рівноваги.",
      },
      {
        title: "Безпечний матеріал",
        description:
          "Пазли виготовлені з гігієнічного гіпоалергенного матеріалу на основі ПВХ.",
      },
      {
        title: "Гарантія 12 місяців",
        description:
          "Виробник надає річну гарантію на масажний килимок ORTEK.",
      },
    ],

    // Властивості та вплив
    effects: [
      "Стимуляція рецепторів підошовної поверхні стоп.",
      "Сприяння зміцненню м'язів стоп і тренуванню їхнього тонусу.",
      "Сприяння підтриманню нормального кровообігу в ногах.",
      "Допомога у зменшенні відчуття напруги та втоми в ногах.",
      "Тренування координації рухів і рівноваги.",
      "Різноманітна тактильна стимуляція завдяки поєднанню рельєфів.",
    ],

    // Показання до застосування
    indications: [
      {
        title: "Плоскостопість",
        description:
          "Може використовуватися як допоміжний засіб у комплексі заходів, спрямованих на тренування м'язів стоп і підтримання їхньої функції.",
      },
      {
        title: "Клишоногість",
        description:
          "Може застосовуватися як елемент рухових занять за рекомендацією фахівця.",
      },
      {
        title: "Вальгусна деформація стоп",
        description:
          "Може використовуватися в комплексній програмі вправ для стоп за рекомендацією лікаря або фізичного терапевта.",
      },
      {
        title: "Профілактика порушень стоп",
        description:
          "Різноманітні рельєфи можна використовувати для рухової активності та тренування м'язів стоп.",
      },
      {
        title: "Втома та напруга в ногах",
        description:
          "Масажні поверхні та вправи можуть допомагати зменшувати відчуття втоми після навантажень.",
      },
      {
        title: "Інші порушення опорно-рухового апарату",
        description:
          "Використання килимка як частини комплексу вправ визначається індивідуально відповідно до рекомендацій фахівця.",
      },
    ],

    // Рельєфи
    reliefs: [
      {
        hardness: "soft",
        name: "Травка",
        image: "/images/textures/grass-angle.webp",
      },
      {
        hardness: "soft",
        name: "Галька",
        image: "/images/textures/pebbles-top.webp",
      },
      {
        hardness: "soft",
        name: "Гриби",
        image: "/images/textures/mushrooms-top.webp",
      },
      {
        hardness: "medium",
        name: "Їжачки",
        image: "/images/textures/hedgehogs-angle.webp",
      },
      {
        hardness: "hard",
        name: "Шишки",
        image: "/images/textures/cones-angle.webp",
      },
      {
        hardness: "hard",
        name: "Шипи",
        image: "/images/textures/spikes-angle.webp",
      },
    ],

    // Характеристики
    specifications: {
      brand: "ORTEK",
      material: "Гігієнічний гіпоалергенний ПВХ",
      moduleSize: "26 × 26 см",
      weight: "1,7 кг",
      packageSize: "28 × 27 × 9 см",
      country: "Україна",
      warranty: "12 місяців",
    },

    // Комплектація
    packageContents: [
      "6 масажних пазлів із різними рельєфними поверхнями.",
    ],

    // Комплекс вправ
    exercises: [
      {
        name: "Ходьба по килимку вперед-назад",
        duration: "30–40 секунд",
      },
      {
        name: "Піднімання на носочки",
        repetitions: "7–9 разів",
      },
      {
        name: "Перекочування з п'яти на носок",
        duration: "30–40 секунд",
      },
      {
        name: "Ходьба перехресним кроком",
        duration: "30–40 секунд",
      },
      {
        name: "Ходьба на внутрішній стороні стопи",
        duration: "30–40 секунд",
      },
      {
        name: "Ходьба на зовнішній стороні стопи",
        duration: "30–40 секунд",
      },
      {
        name: "Ходьба на носочках",
        duration: "30–60 секунд",
      },
      {
        name: "Присідання з опорою на всю стопу",
        repetitions: "7–9 разів",
      },
      {
        name: "Утримання рівноваги на одній нозі",
        duration: "20–30 секунд на кожну ногу",
      },
      {
        name: "Стрибки з елемента на елемент",
        repetitions: "7–9 разів",
      },
      {
        name: "Стрибки на одній нозі",
        repetitions: "6–8 разів на кожну ногу",
      },
      {
        name: "Ходьба по килимку в положенні напівсидячи",
        duration: "20–30 секунд",
      },
    ],

    // Відео
    video: {
      url: "https://www.youtube.com/embed/JE4Gipsz0YQ?start=16",
      title: "Комплекс вправ на масажному килимку ORTEK",
    },

    // Рекомендації щодо занять
    usageRecommendations: [
      "Виробник рекомендує займатися 3–5 разів на тиждень.",
      "Вправи можна виконувати в ігровій формі.",
      "Інтенсивність і тривалість занять слід підбирати відповідно до віку та індивідуальних особливостей.",
      "За наявності порушень розвитку стоп програму занять варто узгодити з фахівцем.",
    ],

    // Протипоказання
    contraindications: [
      "Відкриті рани на шкірі стоп.",
      "Запальні процеси на шкірі стоп.",
      "Синдром діабетичної стопи.",
    ],

        // Індивідуальні запитання про товар
    faq: [
      {
        question: "Що входить до набору ORTEK «Пазли Мікс» (6)?",
        answer:
          "Набір складається із шести пазлів із різними рельєфними поверхнями: Травка, Галька, Гриби, Їжачки, Шипи та Шишки. Розмір одного пазла — 26 × 26 см.",
      },
      {
        question: "Чим відрізняються рельєфи пазлів?",
        answer:
          "У наборі представлені три рівні твердості. Травка, Галька та Гриби — м'які рельєфи; Їжачки — середньої твердості; Шипи та Шишки — тверді. Їх можна комбінувати для різноманітних відчуттів під час занять.",
      },
    ],

    // Додаткова інформація
    additionalInfo: [
      "Кольорова гама виробу може відрізнятися від фотографій на сайті.",
      "Комплекс вправ можна використовувати разом із відеотренуванням.",
    ],

    // Пов'язані товари
    relatedProducts: [],

    // SEO
    seo: {
      title:
        "Масажний килимок ORTEK Пазли Мікс 6 елементів — купити в Україні",

      description:
        "Масажний килимок ORTEK Пазли Мікс на 6 елементів. Різні рельєфні поверхні, гіпоалергенний ПВХ, комплекс вправ для стоп. Ціна 1280 грн.",
    },
  },
];


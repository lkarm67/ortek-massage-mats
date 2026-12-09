
export type Product = {
  id: number;
  slug: string;
  name: string;
  description: string;
  features: string[];
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    slug: "ortek-mix-6",
    name: "Масажний килимок ORTEK MIX — 6 елементів",
    description:
      "Модульний набір із різними рельєфними поверхнями. Елементи можна поєднувати між собою.",
    features: [
      "6 елементів",
      "Різні рельєфні поверхні",
      "Модульна конструкція",
    ],
    image: "/images/ortek-mix-6.jpg",
  },
  {
    id: 2,
    slug: "ortek-mix-8",
    name: "Масажний килимок ORTEK MIX — 8 елементів",
    description:
      "Модульний набір із різними рельєфами для різноманітних тактильних відчуттів.",
    features: [
      "8 елементів",
      "Різні рельєфні поверхні",
      "Розмір елемента 26 × 26 см",
    ],
    image: "/images/ortek-mix-8.jpg",
  },
  {
    id: 3,
    slug: "ortek-other-mats",
    name: "Інші масажні килимки ORTEK",
    description:
      "Ознайомтеся з іншими наборами ORTEK та оберіть варіант відповідно до своїх потреб.",
    features: [
      "Різні моделі",
      "Різноманітні рельєфи",
      "Модульні елементи",
    ],
    image: "/images/ortek-hard.jpg",
  },
  {
    id: 4,
    slug: "ortek-math-32",
    name: "Масажний килимок ORTEK «Математика»",
    description:
      "Ігровий набір, який поєднує рельєфні поверхні з елементами для знайомства з математикою.",
    features: [
      "32 елементи",
      "Навчальна гра",
      "Модульна конструкція",
    ],
    image: "/images/ortek-math-32.jpg",
  },
];

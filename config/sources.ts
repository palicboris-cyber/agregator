import { categories } from "./categories";

export interface Source {
  name: string;
  url: string;
  category: typeof categories[number];  // Ograničenje na definisane kategorije
}

export const sources: Source[] = [
  {
    name: "Blic",
    url: "https://www.blic.rs/rss/Vesti/Politika",
    category: "Politika",
  },
  {
    name: "Kurir Sport",
    url: "https://www.kurir.rs/rss/sport",
    category: "Sport",
  },
  {
    name: "Blic",
    url: "https://www.blic.rs/rss/Zabava/Vesti",
    category: "Zabava",
  },
  {
    name: "Mozzartsport",
    url: "https://www.mozzartsport.com/rss/0.xml",
    category: "Sport",
  },
  {
    name: "Politika",
    url: "https://www.politika.rs/sr/columns/rss/2",
    category: "Politika",
  },
];

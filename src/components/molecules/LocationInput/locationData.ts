export interface LocationItemBase {
  id: string;
  name: string;
  type: "continent" | "country" | "region" | "city" | "hotel" | "category";
  keywords: string[];
}

export interface ContinentItem extends LocationItemBase {
  type: "continent";
}

export interface CountryItem extends LocationItemBase {
  type: "country";
  continent: string;
}

export interface RegionItem extends LocationItemBase {
  type: "region";
  country: string;
}

export interface CityItem extends LocationItemBase {
  type: "city";
  region: string;
  country: string;
}

export interface HotelItem extends LocationItemBase {
  type: "hotel";
  city: string;
  region: string;
  country: string;
  stars?: number;
}

export interface CategoryItem extends LocationItemBase {
  type: "category";
}

export type LocationItem =
  | ContinentItem
  | CountryItem
  | RegionItem
  | CityItem
  | HotelItem
  | CategoryItem;

// Simple mock data for example
export const continents: ContinentItem[] = [
  {
    id: "asia",
    name: "Châu Á",
    type: "continent",
    keywords: ["asia", "châu á", "chau a"],
  },
  {
    id: "europe",
    name: "Châu Âu",
    type: "continent",
    keywords: ["europe", "châu âu", "chau au"],
  },
];

export const countries: CountryItem[] = [
  {
    id: "vietnam",
    name: "Việt Nam",
    type: "country",
    continent: "asia",
    keywords: ["vietnam", "việt nam", "viet nam"],
  },
  {
    id: "thailand",
    name: "Thái Lan",
    type: "country",
    continent: "asia",
    keywords: ["thailand", "thái lan", "thai lan"],
  },
  {
    id: "france",
    name: "Pháp",
    type: "country",
    continent: "europe",
    keywords: ["france", "pháp", "phap"],
  },
];

export const regions: RegionItem[] = [
  {
    id: "north-vietnam",
    name: "Miền Bắc",
    type: "region",
    country: "vietnam",
    keywords: ["north", "miền bắc", "mien bac", "bắc bộ", "bac bo"],
  },
  {
    id: "central-vietnam",
    name: "Miền Trung",
    type: "region",
    country: "vietnam",
    keywords: ["central", "miền trung", "mien trung", "trung bộ", "trung bo"],
  },
  {
    id: "south-vietnam",
    name: "Miền Nam",
    type: "region",
    country: "vietnam",
    keywords: ["south", "miền nam", "mien nam", "nam bộ", "nam bo"],
  },
];

export const cities: CityItem[] = [
  {
    id: "hanoi",
    name: "Hà Nội",
    type: "city",
    region: "north-vietnam",
    country: "vietnam",
    keywords: ["hanoi", "hà nội", "ha noi", "thủ đô"],
  },
  {
    id: "danang",
    name: "Đà Nẵng",
    type: "city",
    region: "central-vietnam",
    country: "vietnam",
    keywords: ["danang", "đà nẵng", "da nang"],
  },
  {
    id: "hochiminh",
    name: "TP. Hồ Chí Minh",
    type: "city",
    region: "south-vietnam",
    country: "vietnam",
    keywords: [
      "hochiminh",
      "hồ chí minh",
      "ho chi minh",
      "saigon",
      "sài gòn",
      "sai gon",
    ],
  },
  {
    id: "paris",
    name: "Paris",
    type: "city",
    region: "ile-de-france",
    country: "france",
    keywords: ["paris", "pari"],
  },
];

export const hotels: HotelItem[] = [
  {
    id: "metropole-hanoi",
    name: "Sofitel Legend Metropole Hanoi",
    type: "hotel",
    city: "hanoi",
    region: "north-vietnam",
    country: "vietnam",
    keywords: ["metropole", "sofitel", "5 sao", "luxury"],
    stars: 5,
  },
  {
    id: "sheraton-saigon",
    name: "Sheraton Saigon Hotel & Towers",
    type: "hotel",
    city: "hochiminh",
    region: "south-vietnam",
    country: "vietnam",
    keywords: ["sheraton", "5 sao", "towers"],
    stars: 5,
  },
  {
    id: "hyatt-danang",
    name: "Hyatt Regency Danang Resort & Spa",
    type: "hotel",
    city: "danang",
    region: "central-vietnam",
    country: "vietnam",
    keywords: ["hyatt", "resort", "spa", "5 sao"],
    stars: 5,
  },
];

export const categories: CategoryItem[] = [
  {
    id: "beach",
    name: "Biển",
    type: "category",
    keywords: ["beach", "biển", "bien", "bãi biển", "bai bien"],
  },
  {
    id: "mountain",
    name: "Núi",
    type: "category",
    keywords: ["mountain", "núi", "nui", "đồi", "doi"],
  },
  {
    id: "city",
    name: "Thành phố",
    type: "category",
    keywords: ["city", "thành phố", "thanh pho", "đô thị", "do thi"],
  },
];

// Function to get all locations into a flat array for search
export const getAllLocations = (): LocationItem[] => {
  return [
    ...continents,
    ...countries,
    ...regions,
    ...cities,
    ...hotels,
    ...categories,
  ];
};

// Function to search across all location types
export const searchLocations = (query: string): LocationItem[] => {
  if (!query.trim()) return [];

  const lowerQuery = query.toLowerCase().trim();
  return getAllLocations().filter((item) => {
    // Check name match
    if (item.name.toLowerCase().includes(lowerQuery)) return true;

    // Check keywords match
    return item.keywords.some((keyword) =>
      keyword.toLowerCase().includes(lowerQuery),
    );
  });
};

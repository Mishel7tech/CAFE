export type MenuCategory =
  | 'Hot Coffee'
  | 'Cold Coffee'
  | 'Iced Coffee'
  | 'Cloud Series'
  | 'Shakes'
  | 'Matcha'
  | 'Tea'
  | 'Hot Chocolate'
  | 'Food'
  | 'Sandwiches'
  | 'Burgers'
  | 'Fries'
  | 'Desserts'
  | 'Combos';

export type DietaryType = 'Veg' | 'Vegan Option';

export type Showcase3DType =
  | 'hot-cup'
  | 'iced-glass'
  | 'cloud-glass'
  | 'dessert-cup'
  | 'matcha-glass';

export interface MenuItem {
  id: string;
  slug: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  longDescription: string;
  ingredients: string[];
  servingStyle: string;
  dietary: DietaryType;
  isBestseller?: boolean;
  isFeatured?: boolean;
  image: string;
  showcaseType: Showcase3DType;
  accentColor: string;
  sizes: {
    label: string;
    volume: string;
    priceDelta: number;
  }[];
  customizable: boolean;
}

export interface CafeStore {
  id: string;
  slug: string;
  name: string;
  city: string;
  state: string;
  neighborhood: string;
  address: string;
  pincode: string;
  phone: string;
  hours: string;
  isFlagship?: boolean;
  coordinates: {
    lat: number;
    lng: number;
    mapX: number;
    mapY: number;
  };
  amenities: string[];
  highlights: string[];
  heroImage: string;
  gallery: string[];
}

export interface OfferItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  availability: string;
  validUntil: string;
  image: string;
}

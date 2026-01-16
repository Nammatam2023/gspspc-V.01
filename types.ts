
export interface Product {
  id: string;
  code: string;
  name: string;
  category: 'Flooring' | 'Stair' | 'Accessory';
  price: number;
  description: string;
  image: string;
  features: string[];
}

export interface ShowroomItem {
  id: string;
  title: string;
  image: string;
  type: string;
}

export enum Tab {
  Home = 'home',
  Catalog = 'catalog',
  Showroom = 'showroom',
  Guide = 'guide',
  Contact = 'contact'
}

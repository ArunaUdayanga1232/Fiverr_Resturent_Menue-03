export interface MenuItem {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  isVeg: boolean;
  images: string[];
}

export type Category = 'All' | 'Appetizers' | 'Main Course' | 'Desserts' | 'Signature Cocktails';

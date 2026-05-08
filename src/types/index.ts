export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  stock: number;
  isAiRecommended?: boolean;
  isTopSeller?: boolean;
  rating?: number;
  reviews?: number;
  ai_explanation?: string;
}

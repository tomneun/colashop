
export interface QuantityPrice {
  minQuantity: number;
  maxQuantity?: number;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  quantityPrices?: QuantityPrice[];
  image: string;
  description: string;
  category: string;
  rating: number;
  reviews: number;
  videoUrl: string;
  detailedDescription: string;
  specifications: string[];
}

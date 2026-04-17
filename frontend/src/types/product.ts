// types/product.ts

export interface Product {
  id: number;
  name: string;
  price: number;
  mrp?: number; // Maximum Retail Price (original price)
  unit: string;
  image: string;
  category?: string;
  description?: string;
}
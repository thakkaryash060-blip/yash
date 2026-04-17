// types/review.ts

export interface Review {
  id: string;
  customer_name: string;
  rating: number;
  comment: string;
  date: string;
  product_id?: number;
  verified: boolean;
  location?: string;
  email?: string;
}

export interface ReviewFormData {
  customer_name: string;
  email: string;
  rating: number;
  comment: string;
  location: string;
  product_id?: number;
}
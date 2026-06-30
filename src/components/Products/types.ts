export interface ProductImage {
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface ProductDimensions {
  weight_kg: number;
  length_cm: number;
  width_cm: number;
  height_cm: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  images: ProductImage[];
  dimensions: ProductDimensions;
  tags: string[];
}

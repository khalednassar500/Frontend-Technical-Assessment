export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface CreateProductPayload {
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export type SortOption = "price-asc" | "price-desc" | "category";

export type Product = {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  reviewCount: number;
  category: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

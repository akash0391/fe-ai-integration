export type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
};

export type CartItem = Product & { quantity: number };

export type Order = {
  id: string;
  date: string;
  status: "Delivered" | "Shipped" | "Processing";
  total: number;
  items: { name: string; quantity: number; price: number }[];
};

export type View = "products" | "cart" | "orders";

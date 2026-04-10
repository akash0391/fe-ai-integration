import type { Order, Product } from "./types";

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 129.99,
    description: "Noise-cancelling over-ear headphones.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 249.0,
    description: "Track fitness and notifications.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 79.5,
    description: "Portable speaker with deep bass.",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: 149.99,
    description: "RGB backlit, tactile switches.",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Gaming Mouse",
    price: 59.99,
    description: "High precision wireless mouse.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "4K Monitor",
    price: 399.0,
    description: "27-inch ultra HD display.",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    name: "Laptop Stand",
    price: 39.99,
    description: "Ergonomic aluminum stand.",
    image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    name: "USB-C Hub",
    price: 49.99,
    description: "7-in-1 multiport adapter.",
    image: "https://images.unsplash.com/photo-1625723044792-44de16ccb4e4?auto=format&fit=crop&w=800&q=80",
  },
];

export const sampleOrders: Order[] = [
  {
    id: "ORD-10293",
    date: "2026-04-02",
    status: "Delivered",
    total: 209.49,
    items: [
      { name: "Wireless Headphones", quantity: 1, price: 129.99 },
      { name: "Bluetooth Speaker", quantity: 1, price: 79.5 },
    ],
  },
  {
    id: "ORD-10288",
    date: "2026-03-24",
    status: "Shipped",
    total: 249.0,
    items: [{ name: "Smart Watch", quantity: 1, price: 249.0 }],
  },
  {
    id: "ORD-10275",
    date: "2026-03-11",
    status: "Processing",
    total: 199.98,
    items: [
      { name: "Mechanical Keyboard", quantity: 1, price: 149.99 },
      { name: "USB-C Hub", quantity: 1, price: 49.99 },
    ],
  },
];

"use client";

import { useEffect, useState } from "react";
import { ShoppingCart, Package, Send, Sun, Moon, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
};

const products: Product[] = [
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

export default function Home() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "ai"; text: string }[]>([
    { role: "ai", text: "Hi! How can I help you shop today?" },
  ]);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    const initial = stored ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(initial);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message.trim()) return;
    setMessages((m) => [...m, { role: "user", text: message }]);
    setMessage("");
  };

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,var(--primary)/0.18,transparent_55%),radial-gradient(ellipse_at_bottom_right,var(--chart-2)/0.18,transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:32px_32px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />
      <header className="border-b border-border bg-card/60 backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-6">
          <h1 className="text-xl font-bold tracking-tight">ShopMate</h1>
          <nav className="flex items-center gap-3">
            <Button variant="default" size="icon" aria-label="Cart">
              <ShoppingCart className="size-4.5" />
            </Button>
            <Button variant="default" size="icon" aria-label="Orders">
              <Package className="size-4.5" />
            </Button>
            <Button onClick={() => setTheme(theme === "light" ? "dark" : "light")} variant="default" size="icon" aria-label="Toggle theme">
              {theme === "light" ? <Moon className="size-4.5" /> : <Sun className="size-4.5" />}
            </Button>
          </nav>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto px-6 py-10 hidden-scroll">
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">Products</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div
                key={p.id}
                className="group flex flex-col rounded-2xl border border-border bg-card/70 p-4 shadow-sm backdrop-blur-sm transition hover:border-primary/40 hover:shadow-lg"
              >
                <div className="h-44 overflow-hidden rounded-xl bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col">
                  <h3 className="text-base font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold">${p.price.toFixed(2)}</span>
                    <Button size="icon" aria-label="Add to cart">
                      <Plus className="size-4.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        <aside className="flex h-full w-full max-w-md flex-col border-l border-border bg-card/70 backdrop-blur-md hidden-scroll">
          <div className="border-b border-border px-5 py-4">
            <h3 className="text-lg font-semibold">Chat with AI</h3>
            <p className="text-xs text-muted-foreground">
              Ask about products, orders, or recommendations.
            </p>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-border px-4 py-3"
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30"
            />
            <Button type="submit" size="icon" aria-label="Send">
              <Send className="size-4.5" />
            </Button>
          </form>
        </aside>
      </div>
    </div>
  );
}

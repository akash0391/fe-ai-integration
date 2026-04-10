"use client";

import { useEffect, useState } from "react";
import { ShoppingCart, Package, Send, Sun, Moon, Plus } from "lucide-react";

type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
  emoji: string;
};

const products: Product[] = [
  { id: 1, name: "Wireless Headphones", price: 129.99, description: "Noise-cancelling over-ear headphones.", emoji: "🎧" },
  { id: 2, name: "Smart Watch", price: 249.0, description: "Track fitness and notifications.", emoji: "⌚" },
  { id: 3, name: "Bluetooth Speaker", price: 79.5, description: "Portable speaker with deep bass.", emoji: "🔊" },
  { id: 4, name: "Mechanical Keyboard", price: 149.99, description: "RGB backlit, tactile switches.", emoji: "⌨️" },
  { id: 5, name: "Gaming Mouse", price: 59.99, description: "High precision wireless mouse.", emoji: "🖱️" },
  { id: 6, name: "4K Monitor", price: 399.0, description: "27-inch ultra HD display.", emoji: "🖥️" },
  { id: 7, name: "Laptop Stand", price: 39.99, description: "Ergonomic aluminum stand.", emoji: "💻" },
  { id: 8, name: "USB-C Hub", price: 49.99, description: "7-in-1 multiport adapter.", emoji: "🔌" },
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

  const iconBtn =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800";

  return (
    <div className="flex h-screen flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="flex h-16 items-center justify-between px-6">
          <h1 className="text-xl font-bold tracking-tight">ShopMate</h1>
          <nav className="flex items-center gap-3">
            <button className={iconBtn} aria-label="Cart">
              <ShoppingCart size={18} />
            </button>
            <button className={iconBtn} aria-label="Orders">
              <Package size={18} />
            </button>
            <button
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className={iconBtn}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </nav>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto px-6 py-10">
          <h2 className="mb-6 text-2xl font-semibold">Products</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div
                key={p.id}
                className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex h-40 items-center justify-center rounded-xl bg-zinc-100 text-6xl dark:bg-zinc-800">
                  {p.emoji}
                </div>
                <div className="mt-4 flex flex-1 flex-col">
                  <h3 className="text-base font-semibold">{p.name}</h3>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{p.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold">${p.price.toFixed(2)}</span>
                    <button
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
                      aria-label="Add to cart"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        <aside className="flex h-full w-full max-w-md flex-col border-l border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
            <h3 className="text-lg font-semibold">Chat with AI</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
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
                      ? "bg-indigo-600 text-white"
                      : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-zinc-200 px-4 py-3 dark:border-zinc-800"
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm outline-none focus:border-indigo-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            />
            <button
              type="submit"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white hover:bg-indigo-700"
              aria-label="Send"
            >
              <Send size={18} />
            </button>
          </form>
        </aside>
      </div>
    </div>
  );
}

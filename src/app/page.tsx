"use client";

import { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { ProductsPage } from "@/components/ProductsPage";
import { CartPage } from "@/components/CartPage";
import { OrdersPage } from "@/components/OrdersPage";
import { ChatPanel } from "@/components/ChatPanel";
import type { CartItem, Product, View } from "@/lib/types";

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [view, setView] = useState<View>("products");

  useEffect(() => {
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    const initial = stored ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(initial);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeFromCart = (id: number) => setCart((prev) => prev.filter((i) => i.id !== id));

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,var(--primary)/0.18,transparent_55%),radial-gradient(ellipse_at_bottom_right,var(--chart-2)/0.18,transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:32px_32px] opacity-30 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]" />

      <Header
        onViewChange={setView}
        cartCount={cartCount}
        theme={theme}
        onToggleTheme={() => setTheme(theme === "light" ? "dark" : "light")}
      />

      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto hidden-scroll">
          {view === "products" && <ProductsPage onAddToCart={addToCart} />}
          {view === "cart" && (
            <CartPage
              cart={cart}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
              onBrowse={() => setView("products")}
            />
          )}
          {view === "orders" && <OrdersPage onBack={() => setView("products")} />}
        </main>

        <ChatPanel />
      </div>
    </div>
  );
}

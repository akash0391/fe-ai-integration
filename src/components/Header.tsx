"use client";

import { ShoppingCart, Package, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { View } from "@/lib/types";

type HeaderProps = {
  onViewChange: (view: View) => void;
  cartCount: number;
  theme: "light" | "dark";
  onToggleTheme: () => void;
};

export function Header({ onViewChange, cartCount, theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="border-b border-border bg-card/60 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-6">
        <button
          onClick={() => onViewChange("products")}
          className="text-xl font-bold tracking-tight"
        >
          ShopMate
        </button>
        <nav className="flex items-center gap-3">
          <Button
            onClick={() => onViewChange("cart")}
            variant="default"
            size="icon"
            aria-label="Cart"
            className="relative"
          >
            <ShoppingCart className="size-4.5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
                {cartCount}
              </span>
            )}
          </Button>
          <Button
            onClick={() => onViewChange("orders")}
            variant="default"
            size="icon"
            aria-label="Orders"
          >
            <Package className="size-4.5" />
          </Button>
          <Button onClick={onToggleTheme} variant="default" size="icon" aria-label="Toggle theme">
            {theme === "light" ? <Moon className="size-4.5" /> : <Sun className="size-4.5" />}
          </Button>
        </nav>
      </div>
    </header>
  );
}

"use client";

import { ShoppingCart, Plus, Minus, Trash2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CartItem } from "@/lib/types";

type CartPageProps = {
  cart: CartItem[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
  onBrowse: () => void;
};

export function CartPage({ cart, onUpdateQuantity, onRemove, onBrowse }: CartPageProps) {
  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-6 flex items-center gap-3">
        <Button
          onClick={onBrowse}
          variant="outline"
          size="icon"
          aria-label="Back to products"
        >
          <ArrowLeft className="size-4.5" />
        </Button>
        <ShoppingCart className="size-6" />
        <h2 className="text-2xl font-semibold tracking-tight">Your Cart</h2>
      </div>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card/70 py-20 text-center backdrop-blur-sm">
          <ShoppingCart className="mb-3 size-12 text-muted-foreground" />
          <p className="mb-4 text-sm text-muted-foreground">Your cart is empty</p>
          <Button onClick={onBrowse}>Browse products</Button>
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex items-center gap-4 rounded-xl border border-border bg-card/70 p-3 backdrop-blur-sm"
              >
                <div className="size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-semibold">{item.name}</h3>
                  <p className="text-sm text-muted-foreground">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-1 rounded-full border border-border px-1">
                  <Button
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    variant="ghost"
                    size="icon"
                    className="size-7"
                    aria-label="Decrease"
                  >
                    <Minus className="size-3.5" />
                  </Button>
                  <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                  <Button
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    variant="ghost"
                    size="icon"
                    className="size-7"
                    aria-label="Increase"
                  >
                    <Plus className="size-3.5" />
                  </Button>
                </div>
                <div className="w-20 text-right text-sm font-semibold">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <Button
                  onClick={() => onRemove(item.id)}
                  variant="ghost"
                  size="icon"
                  aria-label="Remove"
                >
                  <Trash2 className="size-4" />
                </Button>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-xl border border-border bg-card/70 p-5 backdrop-blur-sm">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total</span>
              <span className="text-2xl font-bold">${total.toFixed(2)}</span>
            </div>
            <Button className="w-full">Checkout</Button>
          </div>
        </>
      )}
    </div>
  );
}

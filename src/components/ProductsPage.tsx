"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";
import type { Product } from "@/lib/types";

type ProductsPageProps = {
  onAddToCart: (product: Product) => void;
};

export function ProductsPage({ onAddToCart }: ProductsPageProps) {
  return (
    <div className="px-6 py-10">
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
                <Button onClick={() => onAddToCart(p)} size="icon" aria-label="Add to cart">
                  <Plus className="size-4.5" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

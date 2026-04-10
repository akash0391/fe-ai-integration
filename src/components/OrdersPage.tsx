"use client";

import { Package, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sampleOrders } from "@/lib/data";
import type { Order } from "@/lib/types";

const statusStyles: Record<Order["status"], string> = {
  Delivered: "bg-green-500/15 text-green-600 dark:text-green-400",
  Shipped: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
  Processing: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
};

type OrdersPageProps = {
  onBack: () => void;
};

export function OrdersPage({ onBack }: OrdersPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-6 flex items-center gap-3">
        <Button
          onClick={onBack}
          variant="outline"
          size="icon"
          aria-label="Back to products"
        >
          <ArrowLeft className="size-4.5" />
        </Button>
        <Package className="size-6" />
        <h2 className="text-2xl font-semibold tracking-tight">Your Orders</h2>
      </div>

      {sampleOrders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card/70 py-20 text-center backdrop-blur-sm">
          <Package className="mb-3 size-12 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">No orders yet</p>
        </div>
      ) : (
        <ul className="space-y-4">
          {sampleOrders.map((order) => (
            <li
              key={order.id}
              className="rounded-xl border border-border bg-card/70 p-5 backdrop-blur-sm"
            >
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <h3 className="text-base font-semibold">{order.id}</h3>
                  <p className="text-xs text-muted-foreground">{order.date}</p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[order.status]}`}>
                  {order.status}
                </span>
              </div>
              <ul className="mb-3 space-y-1 border-t border-border pt-3">
                {order.items.map((it, idx) => (
                  <li key={idx} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {it.name} × {it.quantity}
                    </span>
                    <span>${(it.price * it.quantity).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between border-t border-border pt-3 text-sm font-semibold">
                <span>Total</span>
                <span>${order.total.toFixed(2)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

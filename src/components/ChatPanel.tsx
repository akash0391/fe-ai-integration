"use client";

import { useState, type FormEvent } from "react";
import { Send, ShoppingCart, Package, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, sampleOrders } from "@/lib/data";
import type { CartItem, Order, Product } from "@/lib/types";

type AiMessage =
  | { role: "ai"; kind: "text"; text: string }
  | { role: "ai"; kind: "products"; text: string; products: Product[] }
  | { role: "ai"; kind: "cart"; text: string; items: CartItem[] }
  | { role: "ai"; kind: "order"; text: string; order: Order };

type UserMessage = { role: "user"; text: string };

type ChatMessage = AiMessage | UserMessage;

const initialMessages: ChatMessage[] = [
  { role: "ai", kind: "text", text: "Hi! How can I help you shop today?" },
];

function getAiReply(input: string): AiMessage {
  const q = input.toLowerCase();

  if (q.includes("cart")) {
    const items: CartItem[] = [
      { ...products[0], quantity: 1 },
      { ...products[2], quantity: 2 },
    ];
    return {
      role: "ai",
      kind: "cart",
      text: "Here's what's currently in your cart:",
      items,
    };
  }

  if (q.includes("order")) {
    return {
      role: "ai",
      kind: "order",
      text: "Your latest order is on the way:",
      order: sampleOrders[0],
    };
  }

  if (q.includes("place") || q.includes("checkout") || q.includes("buy")) {
    return {
      role: "ai",
      kind: "order",
      text: "Order placed successfully!",
      order: {
        id: "ORD-10310",
        date: "2026-04-10",
        status: "Processing",
        total: 189.98,
        items: [
          { name: "Wireless Headphones", quantity: 1, price: 129.99 },
          { name: "Bluetooth Speaker", quantity: 1, price: 79.5 },
        ],
      },
    };
  }

  if (q.includes("search") || q.includes("find") || q.includes("show") || q.includes("product")) {
    return {
      role: "ai",
      kind: "products",
      text: "Here are some products you might like:",
      products: products.slice(0, 3),
    };
  }

  return {
    role: "ai",
    kind: "text",
    text: "I can help you search products, view your cart, place orders, and track deliveries. What would you like to do?",
  };
}

function AiBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-start">
      <div className="max-w-[90%] rounded-2xl rounded-tl-sm border border-border bg-muted/60 p-3 text-sm">
        {children}
      </div>
    </div>
  );
}

function UserBubble({ text }: { text: string }) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-primary px-4 py-2 text-sm text-primary-foreground">
        {text}
      </div>
    </div>
  );
}

function ProductListBubble({ text, products }: { text: string; products: Product[] }) {
  return (
    <AiBubble>
      <p className="mb-2">{text}</p>
      <ul className="space-y-2">
        {products.map((p) => (
          <li key={p.id} className="flex items-center gap-3 rounded-xl border border-border bg-background/60 p-2">
            <div className="size-12 shrink-0 overflow-hidden rounded-lg bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{p.name}</p>
              <p className="truncate text-xs text-muted-foreground">{p.description}</p>
            </div>
            <span className="text-sm font-bold">${p.price.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </AiBubble>
  );
}

function CartSummaryBubble({ text, items }: { text: string; items: CartItem[] }) {
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return (
    <AiBubble>
      <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
        <ShoppingCart className="size-3.5" />
        Cart summary
      </div>
      <p className="mb-2">{text}</p>
      <ul className="mb-3 space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 rounded-xl border border-border bg-background/60 p-2">
            <div className="size-10 shrink-0 overflow-hidden rounded-lg bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{item.name}</p>
              <p className="text-xs text-muted-foreground">Qty {item.quantity}</p>
            </div>
            <span className="text-sm font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-border pt-2 text-sm font-semibold">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </AiBubble>
  );
}

function OrderBubble({ text, order }: { text: string; order: Order }) {
  const statusStyles: Record<Order["status"], string> = {
    Delivered: "bg-green-500/15 text-green-600 dark:text-green-400",
    Shipped: "bg-blue-500/15 text-blue-600 dark:text-blue-400",
    Processing: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
  };
  return (
    <AiBubble>
      <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
        <CheckCircle2 className="size-3.5" />
        Order details
      </div>
      <p className="mb-2">{text}</p>
      <div className="rounded-xl border border-border bg-background/60 p-3">
        <div className="mb-2 flex items-start justify-between">
          <div>
            <p className="flex items-center gap-1.5 text-sm font-semibold">
              <Package className="size-3.5" />
              {order.id}
            </p>
            <p className="text-xs text-muted-foreground">{order.date}</p>
          </div>
          <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${statusStyles[order.status]}`}>
            {order.status}
          </span>
        </div>
        <ul className="mb-2 space-y-1 border-t border-border pt-2">
          {order.items.map((it, idx) => (
            <li key={idx} className="flex justify-between text-xs">
              <span className="text-muted-foreground">
                {it.name} × {it.quantity}
              </span>
              <span>${(it.price * it.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t border-border pt-2 text-sm font-semibold">
          <span>Total</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </div>
    </AiBubble>
  );
}

function renderAiMessage(m: AiMessage, key: number) {
  switch (m.kind) {
    case "text":
      return (
        <div key={key}>
          <AiBubble>{m.text}</AiBubble>
        </div>
      );
    case "products":
      return <ProductListBubble key={key} text={m.text} products={m.products} />;
    case "cart":
      return <CartSummaryBubble key={key} text={m.text} items={m.items} />;
    case "order":
      return <OrderBubble key={key} text={m.text} order={m.order} />;
  }
}

export function ChatPanel() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  const handleSend = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;
    const reply = getAiReply(trimmed);
    setMessages((m) => [...m, { role: "user", text: trimmed }, reply]);
    setMessage("");
  };

  return (
    <aside className="flex h-full w-full max-w-md flex-col border-l border-border bg-card/70 backdrop-blur-md hidden-scroll">
      <div className="border-b border-border px-5 py-4">
        <h3 className="text-lg font-semibold">Chat with AI</h3>
        <p className="text-xs text-muted-foreground">
          Ask about products, orders, or recommendations.
        </p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4 hidden-scroll">  
        {messages.map((m, i) =>
          m.role === "user" ? <UserBubble key={i} text={m.text} /> : renderAiMessage(m, i)
        )}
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
  );
}

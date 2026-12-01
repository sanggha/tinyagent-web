"use client";

import { useState } from "react";
import { Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "./CartProvider";

export default function AddToCart({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const go = () => {
    add(slug, compact ? 1 : qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  if (compact) {
    return (
      <button onClick={go} className="btn btn-primary !px-3.5 !py-2 text-sm" aria-label="Add to cart">
        {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        {added ? "Added" : "Add"}
      </button>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-full border border-line">
        <button className="p-3 hover:text-brand" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
          <Minus className="h-4 w-4" />
        </button>
        <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
        <button className="p-3 hover:text-brand" onClick={() => setQty((q) => Math.min(99, q + 1))} aria-label="Increase quantity">
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <button onClick={go} className="btn btn-primary flex-1 sm:flex-none sm:min-w-48">
        {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
        {added ? "Added to cart" : "Add to cart"}
      </button>
    </div>
  );
}

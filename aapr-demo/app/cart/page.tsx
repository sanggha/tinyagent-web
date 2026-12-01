"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import VialArt from "@/components/VialArt";
import PageHeader from "@/components/PageHeader";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FLAT, aud } from "@/lib/products";

export default function CartPage() {
  const { lines, subtotal, setQty, remove, clear, ready } = useCart();
  const [placed, setPlaced] = useState<string | null>(null);

  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  const total = subtotal + shipping;
  const toFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  if (placed) {
    return (
      <div className="container-x max-w-xl py-24 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand" />
        <h1 className="mt-4 font-display text-3xl font-semibold">Order received</h1>
        <p className="mt-2 text-ink-soft">
          Demo order <strong>{placed}</strong> has been recorded. This is a demonstration site, so no payment was
          taken and nothing will be shipped.
        </p>
        <Link href="/shop" className="btn btn-primary mt-8">Continue shopping</Link>
      </div>
    );
  }

  return (
    <>
      <PageHeader title="Your cart" />
      <div className="container-x py-10">
        {!ready ? (
          <p className="text-muted">Loading cart…</p>
        ) : lines.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line p-12 text-center">
            <p className="text-lg font-semibold">Your cart is empty</p>
            <p className="mt-1 text-muted">Browse the catalogue to add products.</p>
            <Link href="/shop" className="btn btn-primary mt-6">Shop products</Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <ul className="divide-y divide-line rounded-2xl border border-line">
              {lines.map(({ slug, qty, product: p }) => (
                <li key={slug} className="flex gap-4 p-4">
                  <Link href={`/product/${slug}`} className="w-20 shrink-0 overflow-hidden rounded-xl border border-line sm:w-24">
                    <VialArt hue={p.hue} label={p.name} className="w-full" />
                  </Link>
                  <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <Link href={`/product/${slug}`} className="font-semibold hover:text-brand">{p.name}</Link>
                      <p className="text-sm text-muted">{p.size} · {aud(p.price)} each</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-full border border-line">
                        <button className="p-2 hover:text-brand" onClick={() => setQty(slug, qty - 1)} aria-label={`Decrease ${p.name}`}>
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-sm font-semibold">{qty}</span>
                        <button className="p-2 hover:text-brand" onClick={() => setQty(slug, qty + 1)} aria-label={`Increase ${p.name}`}>
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="w-20 text-right font-semibold">{aud(qty * p.price)}</span>
                      <button onClick={() => remove(slug)} className="p-2 text-muted hover:text-red-600" aria-label={`Remove ${p.name}`}>
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-2xl border border-line bg-paper p-6">
              <h2 className="text-lg font-semibold">Order summary</h2>
              {toFree > 0 && (
                <div className="mt-4">
                  <p className="text-sm text-ink-soft">
                    Add <strong>{aud(toFree)}</strong> for free express shipping
                  </p>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
                    <div className="h-full bg-brand" style={{ width: `${(subtotal / FREE_SHIPPING_THRESHOLD) * 100}%` }} />
                  </div>
                </div>
              )}
              <dl className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between"><dt>Subtotal</dt><dd>{aud(subtotal)}</dd></div>
                <div className="flex justify-between"><dt>Shipping</dt><dd>{shipping ? aud(shipping) : "Free"}</dd></div>
                <div className="flex justify-between border-t border-line pt-3 text-base font-bold"><dt>Total</dt><dd>{aud(total)}</dd></div>
                <p className="text-xs text-muted">Prices include GST.</p>
              </dl>
              <form
                className="mt-5 space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  setPlaced("AAPR-" + Math.floor(100000 + Math.random() * 900000));
                  clear();
                }}
              >
                <label className="flex items-start gap-2 text-xs text-ink-soft">
                  <input type="checkbox" required className="mt-0.5 accent-[var(--color-brand)]" />
                  <span>
                    I confirm these products are for laboratory research use only and I agree to the{" "}
                    <Link href="/terms" className="underline">terms</Link>.
                  </span>
                </label>
                <button className="btn btn-primary w-full">
                  Place demo order <ArrowRight className="h-4 w-4" />
                </button>
              </form>
              <p className="mt-3 text-center text-xs text-muted">Demo checkout — no payment is taken.</p>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}

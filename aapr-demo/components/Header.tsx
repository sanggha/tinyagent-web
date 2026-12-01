"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, ShoppingBag, X, Truck } from "lucide-react";
import Logo from "./Logo";
import { useCart } from "./CartProvider";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/products";

const NAV = [
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/quality", label: "Quality" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const { count, ready } = useCart();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-ink text-white text-xs sm:text-sm">
        <div className="container-x flex items-center justify-center gap-2 py-2 text-center">
          <Truck className="h-4 w-4 shrink-0 text-accent" aria-hidden />
          <span>
            Free express shipping Australia-wide on orders over ${FREE_SHIPPING_THRESHOLD}
          </span>
        </div>
      </div>
      <div className="bg-white/95 backdrop-blur border-b border-line">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Logo />
          <nav className="hidden md:flex items-center gap-7" aria-label="Main">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`text-sm font-semibold transition-colors hover:text-brand ${
                  path.startsWith(n.href) ? "text-brand" : "text-ink-soft"
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Link href="/cart" className="relative rounded-full p-2.5 hover:bg-paper" aria-label={`Cart, ${count} items`}>
              <ShoppingBag className="h-5 w-5" />
              {ready && count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[0.68rem] font-bold text-white">
                  {count}
                </span>
              )}
            </Link>
            <button
              className="md:hidden rounded-full p-2.5 hover:bg-paper"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="md:hidden border-t border-line bg-white" aria-label="Mobile">
            <div className="container-x flex flex-col py-2">
              {NAV.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="py-3 font-semibold text-ink-soft border-b border-line last:border-0"
                >
                  {n.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

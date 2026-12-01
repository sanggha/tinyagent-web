import Link from "next/link";
import VialArt from "./VialArt";
import AddToCart from "./AddToCart";
import { aud, categoryLabel, type Product } from "@/lib/products";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-lg hover:shadow-ink/5">
      <Link href={`/product/${p.slug}`} className="block overflow-hidden">
        <VialArt hue={p.hue} label={p.name} className="aspect-square w-full transition-transform duration-300 group-hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-muted">{categoryLabel(p.category)}</p>
        <h3 className="font-semibold leading-snug">
          <Link href={`/product/${p.slug}`} className="hover:text-brand">
            {p.name}
          </Link>
        </h3>
        <p className="text-sm text-muted">
          {p.size}
          {p.purity ? ` · ${p.purity}` : ""}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <span className="text-lg font-bold">{aud(p.price)}</span>
          <AddToCart slug={p.slug} compact />
        </div>
      </div>
    </article>
  );
}

"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import ProductCard from "./ProductCard";
import { CATEGORIES, PRODUCTS, type Category } from "@/lib/products";

type Sort = "featured" | "price-asc" | "price-desc" | "name";

export default function ShopClient() {
  const params = useSearchParams();
  const initial = params.get("category") as Category | null;
  const [cat, setCat] = useState<Category | "all">(
    initial && CATEGORIES.some((c) => c.id === initial) ? initial : "all",
  );
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("featured");

  const items = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = PRODUCTS.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (!term ||
          p.name.toLowerCase().includes(term) ||
          p.subtitle.toLowerCase().includes(term) ||
          p.sequence?.toLowerCase().includes(term)),
    );
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "featured") sorted.sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
    return sorted;
  }, [cat, q, sort]);

  const pills: { id: Category | "all"; label: string }[] = [{ id: "all", label: "All" }, ...CATEGORIES];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Categories">
          {pills.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={cat === p.id}
              onClick={() => setCat(p.id)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                cat === p.id ? "border-brand bg-brand text-white" : "border-line bg-white text-ink-soft hover:border-brand"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <label className="relative flex-1 lg:w-64">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="input !pl-9" />
          </label>
          <label>
            <span className="sr-only">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="input !w-auto">
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="name">Name A–Z</option>
            </select>
          </label>
        </div>
      </div>

      <p className="text-sm text-muted">{items.length} product{items.length === 1 ? "" : "s"}</p>

      {items.length ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.slug} p={p} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-line p-12 text-center text-muted">
          No products match “{q}”.
        </div>
      )}
    </div>
  );
}

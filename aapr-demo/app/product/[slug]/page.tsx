import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ChevronRight, FileCheck2, ShieldCheck, Snowflake, Truck } from "lucide-react";
import VialArt from "@/components/VialArt";
import AddToCart from "@/components/AddToCart";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS, aud, categoryLabel, getProduct } from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  const related = PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);

  const specs: [string, string | undefined][] = [
    ["Pack size", p.size],
    ["Purity", p.purity],
    ["Sequence", p.sequence],
    ["Molecular weight", p.mw],
    ["Form", p.form],
    ["Storage", p.storage],
  ];

  return (
    <>
      <div className="container-x pt-6">
        <nav className="flex flex-wrap items-center gap-1 text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/shop" className="hover:text-brand">Shop</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href={`/shop?category=${p.category}`} className="hover:text-brand">{categoryLabel(p.category)}</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-ink">{p.name}</span>
        </nav>
      </div>

      <section className="container-x grid gap-10 py-8 lg:grid-cols-2">
        <div className="self-start overflow-hidden rounded-3xl border border-line lg:sticky lg:top-28">
          <VialArt hue={p.hue} label={p.name} className="w-full" />
        </div>

        <div>
          <p className="eyebrow">{categoryLabel(p.category)}</p>
          <h1 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{p.name}</h1>
          <p className="mt-1 text-ink-soft">{p.subtitle}</p>
          <p className="mt-5 text-3xl font-bold">{aud(p.price)}</p>
          <p className="text-sm text-muted">Incl. GST · {p.size}</p>
          <p className="mt-5 leading-relaxed text-ink-soft">{p.description}</p>

          <div className="mt-6">
            <AddToCart slug={p.slug} />
          </div>

          <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
            <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand" /> Independently tested</li>
            <li className="flex items-center gap-2"><FileCheck2 className="h-4 w-4 text-brand" /> COA included</li>
            <li className="flex items-center gap-2"><Truck className="h-4 w-4 text-brand" /> Same-day dispatch before 1 pm</li>
            <li className="flex items-center gap-2"><Snowflake className="h-4 w-4 text-brand" /> Shipped with cold packs</li>
          </ul>

          <div className="mt-8 overflow-hidden rounded-2xl border border-line">
            <h2 className="bg-paper px-4 py-3 font-semibold">Specifications</h2>
            <dl className="divide-y divide-line text-sm">
              {specs
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k} className="grid grid-cols-3 gap-3 px-4 py-3">
                    <dt className="text-muted">{k}</dt>
                    <dd className={`col-span-2 break-all ${k === "Sequence" ? "font-mono text-xs leading-relaxed" : ""}`}>{v}</dd>
                  </div>
                ))}
            </dl>
          </div>

          <p className="mt-6 rounded-xl bg-accent/10 p-4 text-xs leading-relaxed text-ink-soft">
            <strong className="text-ink">Research use only.</strong> This product is intended solely for laboratory
            and in-vitro research. It is not for human or veterinary use and is not a medicine or therapeutic good.
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x py-10">
          <h2 className="mb-6 font-display text-2xl font-semibold">You may also need</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.slug} p={r} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

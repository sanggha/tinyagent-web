import Link from "next/link";
import { ArrowRight, FlaskConical, ShieldCheck, Snowflake, Truck, FileCheck2, Microscope } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import VialArt from "@/components/VialArt";
import { CATEGORIES, PRODUCTS } from "@/lib/products";

const TRUST = [
  { icon: ShieldCheck, title: "≥ 98% purity", text: "Most peptides verified by HPLC and mass spec." },
  { icon: FileCheck2, title: "COA with every batch", text: "Batch-specific certificate of analysis." },
  { icon: Truck, title: "Fast local dispatch", text: "Orders before 1 pm AEST ship same day." },
  { icon: Snowflake, title: "Cold-chain packing", text: "Insulated packaging with ice packs." },
];

export default function Home() {
  const featured = PRODUCTS.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-tint via-white to-paper">
        <div className="mol-bg absolute inset-0 opacity-70" aria-hidden />
        <div className="container-x relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">Australian-owned · Lab-verified</p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-6xl">
              Peptides you can <span className="text-brand">trust</span> at the bench.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-soft">
              High-purity research peptides and lab supplies, independently tested and shipped cold from
              our Australian facility.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/shop" className="btn btn-primary">
                Shop peptides <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/quality" className="btn btn-ghost">
                Our testing process
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 text-center sm:text-left">
              {[
                ["13", "Products"],
                ["98%", "Typical purity"],
                ["24h", "Dispatch"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-display text-2xl font-semibold text-brand sm:text-3xl">{n}</dd>
                  <dd className="text-xs text-muted sm:text-sm">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4">
            {featured.slice(0, 4).map((p, i) => (
              <Link
                key={p.slug}
                href={`/product/${p.slug}`}
                className={`overflow-hidden rounded-3xl border border-white shadow-xl shadow-ink/10 transition-transform hover:-translate-y-1 ${
                  i % 2 ? "translate-y-6" : ""
                }`}
              >
                <VialArt hue={p.hue} label={p.name} className="w-full" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-line bg-white">
        <div className="container-x grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold text-sm sm:text-base">{title}</p>
                <p className="text-xs text-muted sm:text-sm">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-x py-16 sm:py-20">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">Browse</p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Shop by category</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {CATEGORIES.map((c, i) => {
            const Icon = [FlaskConical, Microscope, Snowflake][i];
            const n = PRODUCTS.filter((p) => p.category === c.id).length;
            return (
              <Link
                key={c.id}
                href={`/shop?category=${c.id}`}
                className="group rounded-2xl border border-line bg-paper p-6 transition-colors hover:border-brand hover:bg-brand-tint"
              >
                <Icon className="h-8 w-8 text-brand" />
                <h3 className="mt-5 text-xl font-semibold">{c.label}</h3>
                <p className="mt-1 text-sm text-ink-soft">{c.blurb}</p>
                <p className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand">
                  {n} products <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="bg-paper py-16 sm:py-20">
        <div className="container-x">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-2">Popular</p>
              <h2 className="font-display text-3xl font-semibold sm:text-4xl">Featured products</h2>
            </div>
            <Link href="/shop" className="hidden sm:inline-flex items-center gap-1 font-semibold text-brand">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow mb-2">Quality first</p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">Every batch, tested twice</h2>
            <p className="mt-4 text-ink-soft">
              We don’t take a manufacturer’s word for it. Each lot is re-tested by an independent laboratory
              before it reaches our shelves, and the results are published with the product.
            </p>
            <Link href="/quality" className="btn btn-ghost mt-6">
              Read about our process
            </Link>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {[
              ["Synthesis", "Solid-phase synthesis by vetted GMP-capable partners."],
              ["Verification", "Independent HPLC and mass-spec on every incoming lot."],
              ["Storage", "Held at −20 °C in our monitored cold room."],
              ["Dispatch", "Packed cold and tracked to your lab door."],
            ].map(([t, d], i) => (
              <li key={t} className="rounded-2xl border border-line p-5">
                <span className="font-display text-3xl font-semibold text-accent">0{i + 1}</span>
                <h3 className="mt-2 font-semibold">{t}</h3>
                <p className="mt-1 text-sm text-ink-soft">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-brand px-6 py-12 text-white sm:px-12">
          <div className="mol-bg absolute inset-0 opacity-30" aria-hidden />
          <div className="relative grid gap-6 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-3xl font-semibold">Ordering for an institution?</h2>
              <p className="mt-2 text-white/80">
                We offer purchase-order accounts, bulk pricing and custom synthesis for universities and research
                organisations.
              </p>
            </div>
            <div className="lg:text-right">
              <Link href="/contact" className="btn bg-white text-brand hover:bg-brand-tint">
                Request a quote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

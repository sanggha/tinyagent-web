import type { Metadata } from "next";
import Link from "next/link";
import { FlaskConical, MapPin, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Built by researchers, for researchers"
        intro="We started AAPR because sourcing reliable peptides in Australia meant long international lead times and patchy documentation. We wanted a local supplier we could trust."
      />
      <section className="container-x grid gap-12 py-14 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5 leading-relaxed text-ink-soft">
          <h2 className="font-display text-2xl font-semibold text-ink">Our story</h2>
          <p>
            The Australian Association of Peptide Research began as a small group of lab scientists pooling orders to
            cut down on freight costs. Before long, other labs were asking to join in. Today we hold a curated
            catalogue of well-characterised peptides in stock, locally, so researchers get what they need in days
            rather than weeks.
          </p>
          <p>
            We keep the range deliberately focused. Every product we list has a clear research application, a
            published specification and independent test results, and we would rather stock fewer items than
            compromise on any of those.
          </p>
          <p>
            We supply universities, contract research organisations, cosmetic formulators and independent
            laboratories across Australia and New Zealand.
          </p>
          <Link href="/contact" className="btn btn-primary mt-2">Get in touch</Link>
        </div>
        <div className="grid gap-4">
          {[
            { icon: MapPin, t: "Australian based", d: "Warehoused and dispatched from our monitored local facility." },
            { icon: FlaskConical, t: "Science-led", d: "Our team has backgrounds in biochemistry and analytical chemistry." },
            { icon: Users, t: "Real support", d: "Talk to a person who understands handling and solubility questions." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="flex gap-4 rounded-2xl border border-line p-5">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">{t}</h3>
                <p className="text-sm text-ink-soft">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

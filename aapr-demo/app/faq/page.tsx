import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "FAQ" };

const FAQS: { group: string; items: [string, string][] }[] = [
  {
    group: "Orders & shipping",
    items: [
      ["How fast do you ship?", "Orders placed before 1 pm AEST on a business day are dispatched the same day by tracked express post. Most metro addresses receive their order in 1–3 business days."],
      ["Do you offer free shipping?", "Yes — express shipping is free on orders over $150. Below that, a flat $12.95 applies Australia-wide."],
      ["Do you ship internationally?", "We currently ship to Australia and New Zealand only."],
      ["Can my institution pay by purchase order?", "Yes. Contact us to set up a PO account with 30-day terms."],
    ],
  },
  {
    group: "Products & quality",
    items: [
      ["How is purity measured?", "Purity is measured by reverse-phase HPLC and identity is confirmed by mass spectrometry. Both are performed by an independent laboratory on every lot."],
      ["Where can I find the certificate of analysis?", "A batch-specific COA is included in every shipment and is available on request before purchase."],
      ["How should I store peptides?", "Store lyophilised peptides at −20 °C, desiccated and away from light. Once reconstituted, aliquot to avoid repeated freeze–thaw cycles."],
      ["What should I dissolve my peptide in?", "Most peptides dissolve in sterile water. Basic or hydrophobic sequences may need a small amount of dilute acetic acid first. Each product page lists our guidance."],
    ],
  },
  {
    group: "Compliance",
    items: [
      ["Who can buy from you?", "Our products are sold for laboratory and in-vitro research only. By ordering you confirm you are purchasing for legitimate research purposes."],
      ["Are these products for human use?", "No. Nothing we sell is a medicine or therapeutic good, and none of it is for human or veterinary use."],
    ],
  },
];

export default function FAQPage() {
  return (
    <>
      <PageHeader eyebrow="Help" title="Frequently asked questions" intro="Can’t find your answer? Our team usually replies within one business day." />
      <section className="container-x max-w-3xl space-y-12 py-14">
        {FAQS.map((g) => (
          <div key={g.group}>
            <h2 className="mb-4 font-display text-2xl font-semibold">{g.group}</h2>
            <div className="divide-y divide-line rounded-2xl border border-line">
              {g.items.map(([q, a]) => (
                <details key={q} className="group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {q}
                    <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink-soft">{a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
        <div className="rounded-2xl bg-brand-tint p-6 text-center">
          <p className="font-semibold">Still have a question?</p>
          <Link href="/contact" className="btn btn-primary mt-4">Contact us</Link>
        </div>
      </section>
    </>
  );
}

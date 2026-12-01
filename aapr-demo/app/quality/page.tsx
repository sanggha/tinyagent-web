import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Quality & testing" };

const STEPS = [
  ["Supplier vetting", "We only work with synthesis partners that can document their process, provide raw analytical data and pass our audit questionnaire."],
  ["Incoming inspection", "Every lot is logged, photographed and quarantined on arrival until testing is complete."],
  ["Independent analysis", "A sample from each lot is sent to an independent laboratory for reverse-phase HPLC (purity) and mass spectrometry (identity)."],
  ["Release", "Lots that meet specification are released to stock and the certificate of analysis is attached to the product listing."],
  ["Controlled storage", "Released stock is held at −20 °C in a temperature-logged freezer with alarm monitoring."],
  ["Cold dispatch", "Orders are packed in insulated mailers with gel packs and sent by tracked express post."],
];

export default function QualityPage() {
  return (
    <>
      <PageHeader
        eyebrow="Quality"
        title="How we test every batch"
        intro="Our quality process is simple: trust, but verify. Here’s what happens before a vial reaches you."
      />
      <section className="container-x max-w-3xl py-14">
        <ol className="relative space-y-8 border-l-2 border-brand-tint pl-8">
          {STEPS.map(([t, d], i) => (
            <li key={t} className="relative">
              <span className="absolute -left-[2.85rem] grid h-9 w-9 place-items-center rounded-full bg-brand font-semibold text-white">
                {i + 1}
              </span>
              <h2 className="text-lg font-semibold">{t}</h2>
              <p className="mt-1 text-ink-soft">{d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {[
            ["HPLC", "Purity by reverse-phase chromatography"],
            ["MS", "Identity confirmed by mass spectrometry"],
            ["COA", "Batch certificate published per lot"],
          ].map(([a, b]) => (
            <div key={a} className="rounded-2xl bg-paper p-6 text-center">
              <p className="font-display text-3xl font-semibold text-brand">{a}</p>
              <p className="mt-1 text-sm text-ink-soft">{b}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

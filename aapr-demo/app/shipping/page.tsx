import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Shipping & returns" };

export default function ShippingPage() {
  return (
    <>
      <PageHeader title="Shipping & returns" />
      <article className="container-x max-w-3xl space-y-8 py-14 leading-relaxed text-ink-soft">
        <section>
          <h2 className="mb-2 text-xl font-semibold text-ink">Dispatch</h2>
          <p>Orders received before 1 pm AEST on business days are dispatched the same day. Orders after that time, or on weekends and public holidays, are dispatched the next business day.</p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-ink">Rates</h2>
          <table className="w-full overflow-hidden rounded-xl border border-line text-sm">
            <thead className="bg-paper text-left text-ink">
              <tr><th className="p-3">Order value</th><th className="p-3">Service</th><th className="p-3">Cost</th></tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr><td className="p-3">Under $150</td><td className="p-3">Tracked express</td><td className="p-3">$12.95</td></tr>
              <tr><td className="p-3">$150 and over</td><td className="p-3">Tracked express</td><td className="p-3">Free</td></tr>
              <tr><td className="p-3">New Zealand</td><td className="p-3">International tracked</td><td className="p-3">$29.95</td></tr>
            </tbody>
          </table>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-ink">Cold-chain packaging</h2>
          <p>Peptides are packed in insulated mailers with gel ice packs. Lyophilised peptides are stable at ambient temperature for the duration of normal transit; please move them to the freezer on arrival.</p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-ink">Returns</h2>
          <p>For quality and safety reasons we can’t accept returns of opened products. If an item arrives damaged, incorrect, or fails to meet its published specification, contact us within 14 days and we’ll replace it or refund you in full.</p>
        </section>
      </article>
    </>
  );
}

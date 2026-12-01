import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = { title: "Terms & research-use policy" };

export default function TermsPage() {
  return (
    <>
      <PageHeader title="Terms & research-use policy" intro="Placeholder terms for demonstration purposes. Have a lawyer review real terms before launch." />
      <article className="container-x max-w-3xl space-y-8 py-14 leading-relaxed text-ink-soft">
        <section>
          <h2 className="mb-2 text-xl font-semibold text-ink">1. Research use only</h2>
          <p>All products are sold exclusively for laboratory and in-vitro research. They are not medicines, therapeutic goods, food, dietary supplements or cosmetics for direct use, and must not be administered to humans or animals.</p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-ink">2. Purchaser obligations</h2>
          <p>By placing an order you confirm that you are at least 18 years old, that you are purchasing for legitimate research purposes, and that you will handle, store and dispose of products in line with applicable laws and laboratory safety practice.</p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-ink">3. Right to refuse</h2>
          <p>We may cancel or refuse any order where we reasonably believe the products are intended for a use other than research.</p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-ink">4. Product information</h2>
          <p>Specifications are provided for identification and research planning. We make no claims about any physiological or therapeutic effect of any product.</p>
        </section>
        <section>
          <h2 className="mb-2 text-xl font-semibold text-ink">5. Pricing</h2>
          <p>All prices are in Australian dollars and include GST unless stated otherwise.</p>
        </section>
      </article>
    </>
  );
}

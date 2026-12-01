import { Suspense } from "react";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ShopClient from "@/components/ShopClient";

export const metadata: Metadata = { title: "Shop" };

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="Catalogue"
        title="Shop all products"
        intro="Research peptides, cosmetic peptide ingredients and the lab supplies to handle them."
      />
      <div className="container-x py-10">
        <Suspense fallback={<p className="text-muted">Loading products…</p>}>
          <ShopClient />
        </Suspense>
      </div>
    </>
  );
}

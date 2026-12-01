import Link from "next/link";
import Logo from "./Logo";
import { CATEGORIES } from "@/lib/products";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80 mt-20">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-relaxed text-white/60">
            Research-grade peptides and laboratory supplies, tested and dispatched from Australia.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-3">Shop</h3>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link className="hover:text-white" href={`/shop?category=${c.id}`}>
                  {c.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="hover:text-white" href="/shop">All products</Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-3">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/about">About us</Link></li>
            <li><Link className="hover:text-white" href="/quality">Quality &amp; testing</Link></li>
            <li><Link className="hover:text-white" href="/faq">FAQ</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-3">Policies</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" href="/shipping">Shipping &amp; returns</Link></li>
            <li><Link className="hover:text-white" href="/terms">Terms &amp; research-use policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x py-6 text-xs leading-relaxed text-white/50 space-y-2">
          <p>
            All products are supplied strictly for laboratory and in-vitro research use only. They are not
            medicines, are not for human or veterinary use, and are not intended to diagnose, treat, cure or
            prevent any disease.
          </p>
          <p>© {new Date().getFullYear()} Australian Association of Peptide Research. Demo site — no real orders are processed.</p>
        </div>
      </div>
    </footer>
  );
}

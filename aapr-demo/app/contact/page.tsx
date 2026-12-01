"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHeader eyebrow="Contact" title="Talk to our team" intro="Questions about a product, an order or a bulk quote? Send us a message." />
      <section className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-5">
          {[
            { icon: Mail, t: "Email", d: "hello@example.com" },
            { icon: Clock, t: "Hours", d: "Mon–Fri, 9 am – 5 pm AEST" },
            { icon: MapPin, t: "Location", d: "Australia (dispatch only — no walk-ins)" },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t} className="flex gap-4">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">{t}</p>
                <p className="text-ink-soft">{d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-line p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-brand" />
              <p className="mt-4 text-xl font-semibold">Thanks — message received</p>
              <p className="mt-1 text-ink-soft">This is a demo form, so nothing was actually sent.</p>
            </div>
          ) : (
            <form
              className="grid gap-4 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <label className="grid gap-1.5 text-sm font-semibold">
                Name
                <input required className="input font-normal" autoComplete="name" />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold">
                Email
                <input required type="email" className="input font-normal" autoComplete="email" />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
                Organisation <span className="font-normal text-muted">(optional)</span>
                <input className="input font-normal" autoComplete="organization" />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
                Topic
                <select className="input font-normal" defaultValue="Product question">
                  <option>Product question</option>
                  <option>Order support</option>
                  <option>Bulk / institutional quote</option>
                  <option>Custom synthesis</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">
                Message
                <textarea required rows={5} className="input font-normal" />
              </label>
              <button className="btn btn-primary sm:col-span-2">Send message</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

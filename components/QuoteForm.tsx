"use client";

import { useState } from "react";
import { PRODUCTS, whatsappLink, CONTACT } from "@/lib/site";

/** Short inquiry form (per brief) — submits straight to WhatsApp with a
    pre-filled message; email fallback link included. No backend needed. */
export function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    product: PRODUCTS[0].name,
    requirement: ""
  });

  const message =
    `Hello Amtreol Enterprise,%0A` +
    `Name: ${form.name}%0A` +
    `Company: ${form.company}%0A` +
    `Product: ${form.product}%0A` +
    `Requirement: ${form.requirement}%0A` +
    `Please share a quote.`;

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <form
      className="grid"
      style={{ gap: 18 }}
      onSubmit={(e) => {
        e.preventDefault();
        window.open(
          `https://wa.me/${CONTACT.whatsapp}?text=${message.replaceAll("%0A", encodeURIComponent("\n"))}`,
          "_blank"
        );
      }}
    >
      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <div className="field">
          <label htmlFor="q-name">Your Name</label>
          <input id="q-name" required value={form.name} onChange={set("name")} placeholder="Full name" />
        </div>
        <div className="field">
          <label htmlFor="q-company">Company</label>
          <input id="q-company" value={form.company} onChange={set("company")} placeholder="Company name" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="q-product">Product</label>
        <select id="q-product" value={form.product} onChange={set("product")}>
          {PRODUCTS.map((p) => (
            <option key={p.id}>{p.name}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="q-req">Requirement (size / micron / color / quantity)</label>
        <textarea
          id="q-req"
          rows={3}
          required
          value={form.requirement}
          onChange={set("requirement")}
          placeholder="e.g. Drum liner, 24 x 36 inch, 100 micron, natural, 200 kg"
        />
      </div>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <button type="submit" className="button whatsapp">
          Send on WhatsApp →
        </button>
        <a
          className="button"
          href={`mailto:${CONTACT.email}?subject=Quote Request — ${form.product}&body=${encodeURIComponent(
            `Name: ${form.name}\nCompany: ${form.company}\nProduct: ${form.product}\nRequirement: ${form.requirement}`
          )}`}
        >
          Or send by Email
        </a>
      </div>
      <p style={{ fontSize: "0.82rem" }}>
        Minimum custom production: 50 kg each size. Sample photo accepted — share it on WhatsApp after sending.
      </p>
    </form>
  );
}

export function WhatsAppQuick({ product }: { product: string }) {
  return (
    <a
      className="button whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      href={whatsappLink(`Hello Amtreol, I want to discuss ${product}. Please guide me.`)}
    >
      Ask Amtreol Expert →
    </a>
  );
}

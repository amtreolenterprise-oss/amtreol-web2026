"use client";

import { useState } from "react";
import { PRODUCTS, whatsappLink, CONTACT } from "@/lib/site";

/** Premium inquiry form — required: Name, Mobile, Product; optional: Size, Micron, Quantity, Industry, Message, Upload */
export function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    product: PRODUCTS[0].name,
    size: "",
    micron: "",
    quantity: "",
    industry: "",
    message: "",
    samplePhoto: false
  });

  const message =
    `Premium Packaging Inquiry from Amtreol Enterprise:%0A` +
    `Name: ${form.name}%0A` +
    `Mobile: ${form.mobile}%0A` +
    `Product: ${form.product}%0A` +
    `${form.size ? `Size: ${form.size}%0A` : ''}` +
    `${form.micron ? `Micron: ${form.micron}%0A` : ''}` +
    `${form.quantity ? `Quantity: ${form.quantity}%0A` : ''}` +
    `${form.industry ? `Industry: ${form.industry}%0A` : ''}` +
    `${form.message ? `Message: ${form.message}%0A` : ''}` +
    `Let's discuss the right protection solution for my material.`;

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
      <div className="field">
        <label htmlFor="q-name">Your Name *</label>
        <input id="q-name" required value={form.name} onChange={set("name")} placeholder="Full name" />
      </div>

      <div className="field">
        <label htmlFor="q-mobile">Mobile Number *</label>
        <input id="q-mobile" required type="tel" value={form.mobile} onChange={set("mobile")} placeholder="Mobile number" />
      </div>

      <div className="field">
        <label htmlFor="q-product">Product Required *</label>
        <select id="q-product" value={form.product} onChange={set("product")}>
          {PRODUCTS.map((p) => (
            <option key={p.id}>{p.name}</option>
          ))}
        </select>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <div className="field">
          <label htmlFor="q-size">Size (optional)</label>
          <input id="q-size" value={form.size} onChange={set("size")} placeholder="e.g. 24 x 36 inch" />
        </div>
        <div className="field">
          <label htmlFor="q-micron">Micron (optional)</label>
          <input id="q-micron" value={form.micron} onChange={set("micron")} placeholder="e.g. 100 micron" />
        </div>
      </div>

      <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        <div className="field">
          <label htmlFor="q-quantity">Quantity (optional)</label>
          <input id="q-quantity" value={form.quantity} onChange={set("quantity")} placeholder="e.g. 200 kg" />
        </div>
        <div className="field">
          <label htmlFor="q-industry">Industry (optional)</label>
          <input id="q-industry" value={form.industry} onChange={set("industry")} placeholder="e.g. Chemical" />
        </div>
      </div>

      <div className="field">
        <label htmlFor="q-message">Message (optional)</label>
        <textarea
          id="q-message"
          rows={3}
          value={form.message}
          onChange={set("message")}
          placeholder="Any specific requirements or questions"
        />
      </div>

      <div className="field" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          type="checkbox"
          id="q-sample"
          checked={form.samplePhoto}
          onChange={(e) => setForm(f => ({ ...f, samplePhoto: e.target.checked }))}
        />
        <label htmlFor="q-sample" style={{ margin: 0 }}>I have a sample photo to share (optional)</label>
      </div>

      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <button type="submit" className="button whatsapp">
          Send Inquiry
        </button>
      </div>
      <p style={{ fontSize: "0.82rem", marginTop: 12 }}>
        Minimum custom production: 50 kg each size. Sample photos accepted — share after sending.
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
      Ask Amtreol Expert
    </a>
  );
}

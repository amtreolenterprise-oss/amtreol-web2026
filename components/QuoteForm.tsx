"use client";

import { useState } from "react";
import { PRODUCTS, whatsappLink, CONTACT } from "@/lib/site";

type FormState = {
  name: string;
  mobile: string;
  email: string;
  product: string;
  size: string;
  micron: string;
  quantity: string;
  industry: string;
  message: string;
  samplePhoto: boolean;
};

type Status = "idle" | "submitting" | "success" | "error";

const INITIAL_FORM: FormState = {
  name: "",
  mobile: "",
  email: "",
  product: PRODUCTS[0].name,
  size: "",
  micron: "",
  quantity: "",
  industry: "",
  message: "",
  samplePhoto: false
};

/** Premium inquiry form — saves to the backend database and opens WhatsApp for direct contact. */
export function QuoteForm({ source = "website" }: { source?: string }) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const whatsappMessage =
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

  const set = (k: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, source })
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        setError(data?.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      setStatus("success");

      // Direct contact: open WhatsApp with the prefilled inquiry
      window.open(
        `https://wa.me/${CONTACT.whatsapp}?text=${whatsappMessage.replaceAll("%0A", encodeURIComponent("\n"))}`,
        "_blank"
      );
    } catch {
      setError("Network error. Please try again or WhatsApp us directly.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="form-success">
        <div className="form-success-icon" aria-hidden="true">✓</div>
        <h3>Thank you, {form.name.split(" ")[0]}!</h3>
        <p>
          Your inquiry has been received. Our team will respond to you shortly — usually within
          24 hours. For an even faster response, continue the conversation on WhatsApp.
        </p>
        <a
          className="button whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          href={whatsappLink(`Hello Amtreol, I just sent an inquiry (${form.product}). Please confirm.`)}
        >
          Continue on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form className="grid" style={{ gap: 18 }} onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="q-name">Your Name *</label>
        <input id="q-name" required value={form.name} onChange={set("name")} placeholder="Full name" />
      </div>

      <div className="field">
        <label htmlFor="q-mobile">Mobile Number *</label>
        <input id="q-mobile" required type="tel" value={form.mobile} onChange={set("mobile")} placeholder="Mobile number" />
      </div>

      <div className="field">
        <label htmlFor="q-email">Email (optional)</label>
        <input id="q-email" type="email" value={form.email} onChange={set("email")} placeholder="Email address" />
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

      <div className="field" style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <input
          type="checkbox"
          id="q-sample"
          checked={form.samplePhoto}
          onChange={(e) => setForm((f) => ({ ...f, samplePhoto: e.target.checked }))}
        />
        <label htmlFor="q-sample" style={{ margin: 0 }}>
          I have a sample photo to share (optional)
        </label>
      </div>

      {status === "error" && <div className="form-error">{error}</div>}

      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <button type="submit" className="button whatsapp" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send Inquiry"}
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

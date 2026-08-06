import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

/* ------------------------------------------------------------------
   Lightweight JSON-file database for the contact / newsletter forms.
   Runs on the Node server (works locally, on Vercel Node functions,
   Railway, Render, etc.).

   Production tip: point DATA_DIR at a persistent volume, or swap these
   functions for Postgres / Vercel KV — the API routes only call these
   helpers, so switching is a one-file change.
   ------------------------------------------------------------------ */

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");
const NEWSLETTER_FILE = path.join(DATA_DIR, "newsletter.json");

export type Inquiry = {
  id: string;
  name: string;
  mobile: string;
  email?: string;
  product: string;
  size?: string;
  micron?: string;
  quantity?: string;
  industry?: string;
  message?: string;
  samplePhoto?: boolean;
  source: string;
  createdAt: string;
};

export type NewsletterSubscriber = {
  id: string;
  email: string;
  createdAt: string;
};

function ensureFile(file: string) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(file)) {
    fs.writeFileSync(file, "[]", "utf-8");
  }
}

function readFile(file: string): unknown[] {
  ensureFile(file);
  try {
    const raw = fs.readFileSync(file, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeFile(file: string, data: unknown[]) {
  ensureFile(file);
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
}

function makeId() {
  return crypto.randomBytes(8).toString("hex");
}

/* ========================= INQUIRIES ========================= */

export function saveInquiry(data: Omit<Inquiry, "id" | "createdAt">): Inquiry {
  const inquiries = readFile(INQUIRIES_FILE) as Inquiry[];
  const inquiry: Inquiry = {
    ...data,
    id: makeId(),
    createdAt: new Date().toISOString()
  };
  inquiries.push(inquiry);
  writeFile(INQUIRIES_FILE, inquiries);
  return inquiry;
}

export function listInquiries(): Inquiry[] {
  const inquiries = readFile(INQUIRIES_FILE) as Inquiry[];
  return inquiries.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

/* ========================= NEWSLETTER ========================= */

export function saveNewsletter(email: string): NewsletterSubscriber {
  const subscribers = readFile(NEWSLETTER_FILE) as NewsletterSubscriber[];
  const existing = subscribers.find(
    (s) => s.email.toLowerCase() === email.toLowerCase()
  );
  if (existing) return existing;

  const subscriber: NewsletterSubscriber = {
    id: makeId(),
    email,
    createdAt: new Date().toISOString()
  };
  subscribers.push(subscriber);
  writeFile(NEWSLETTER_FILE, subscribers);
  return subscriber;
}

export function listNewsletter(): NewsletterSubscriber[] {
  const subscribers = readFile(NEWSLETTER_FILE) as NewsletterSubscriber[];
  return subscribers.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

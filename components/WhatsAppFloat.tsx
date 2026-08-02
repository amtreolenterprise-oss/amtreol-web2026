"use client";

import { useEffect, useState } from "react";
import { whatsappLink, CONTACT } from "@/lib/site";

/** Floating WhatsApp button — appears after slight scroll, all pages. */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(
        `Hello ${CONTACT.location ? "Amtreol Enterprise" : "Amtreol Enterprise"}, I want to discuss an industrial packaging requirement.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className={`whatsapp-float${visible ? " visible" : ""}`}
    >
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16 3C9.4 3 4 8.3 4 14.9c0 2.6.9 5 2.4 6.9L5 25l3.4-1.2c1.8 1.1 3.9 1.8 6.1 1.8h.1c6.6 0 12-5.3 12-11.9S22.6 3 16 3zm0 21.8c-1.9 0-3.7-.5-5.2-1.5l-.4-.2-2 .7.6-2-.3-.4c-1.2-1.5-1.9-3.4-1.9-5.4 0-5 4.5-9 9.1-9 2.5 0 4.7.9 6.4 2.7 1.7 1.7 2.7 4 2.7 6.4 0 5.1-4.5 9.1-9 9.1zm5-6.8c-.3-.1-1.7-.8-1.9-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.3 5.2 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.4z"
        />
      </svg>
    </a>
  );
}

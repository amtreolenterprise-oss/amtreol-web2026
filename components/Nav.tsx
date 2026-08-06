"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["/products", "Products"],
  ["/industries", "Industries"],
  ["/manufacturing-quality", "Manufacturing & Quality"],
  ["/about-contact", "About & Contact"]
] as const;

/** Standard top navigation bar. Transparent over the hero, frosted light
    when scrolled. Accessible mobile menu with Escape close + scroll lock. */
export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Pending route (set by the route-transition system while navigating).
  useEffect(() => {
    const onPending = (e: Event) =>
      setPending((e as CustomEvent<{ href: string }>).detail?.href ?? null);
    const onSettled = () => setPending(null);
    window.addEventListener("amtreol:route-pending", onPending);
    window.addEventListener("amtreol:route-settled", onSettled);
    return () => {
      window.removeEventListener("amtreol:route-pending", onPending);
      window.removeEventListener("amtreol:route-settled", onSettled);
    };
  }, []);

  // The route-transition system closes the mobile menu before navigating
  // so only one pointer-blocking overlay is ever active.
  useEffect(() => {
    const onCloseMenu = () => setOpen(false);
    window.addEventListener("amtreol:close-mobile-menu", onCloseMenu);
    return () => window.removeEventListener("amtreol:close-mobile-menu", onCloseMenu);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPadding = document.body.style.paddingRight;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = scrollbar > 0 ? `${scrollbar}px` : "0px";
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPadding;
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="site-header-inner">
        <Link href="/" className="logo" aria-label="Amtreol Enterprise — home">
          AMTREOL<span>.</span>
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`${pathname === href ? "active" : ""}${
                pending === href && pathname !== href ? " pending" : ""
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="site-header-actions">
          <Link
            className="button primary header-cta"
            href="/about-contact#quote"
            data-event="header_request_sample"
          >
            Request a Sample
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-toggle-bars" aria-hidden />
          </button>
        </div>
      </div>

      <div id="site-mobile-menu" className={`mobile-menu${open ? " open" : ""}`}>
        <nav className="mobile-menu-links" aria-label="Mobile">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`${pathname === href ? "active" : ""}${
                pending === href && pathname !== href ? " pending" : ""
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link
          className="button primary mobile-menu-cta"
          href="/about-contact#quote"
          data-event="header_request_sample"
        >
          Request a Sample
        </Link>
      </div>
    </header>
  );
}

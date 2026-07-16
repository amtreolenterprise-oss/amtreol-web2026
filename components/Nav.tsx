"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  ["/products", "Products"],
  ["/industries", "Industries"],
  ["/manufacturing-quality", "Manufacturing & Quality"],
  ["/about-contact", "About & Contact"]
] as const;

/** Header hides with a 3D tilt when scrolling down and returns with the
    reverse animation when scrolling up. */
export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // hide going down (past hero top), reveal instantly going up
      if (y > lastY.current + 4 && y > 120) setHidden(true);
      else if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav
      className={`nav${scrolled ? " scrolled" : ""}${hidden && !open ? " nav-hidden" : ""}`}
    >
      <Link href="/" className="logo">
        AMTREOL<span>.</span>
      </Link>
      <div className={`nav-links${open ? " open" : ""}`}>
        {links.map(([href, label]) => (
          <Link key={href} href={href} className={pathname === href ? "active" : ""}>
            {label}
          </Link>
        ))}
      </div>
      <Link className="button primary" href="/about-contact#quote">
        Get Quote
      </Link>
      <button className="menu-toggle" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
        {open ? "✕" : "☰"}
      </button>
    </nav>
  );
}

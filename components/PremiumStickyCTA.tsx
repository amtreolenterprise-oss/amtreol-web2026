"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/** Premium sticky CTA that appears across all pages */
export function PremiumStickyCTA() {
  const pathname = usePathname();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Don't show on the contact page to avoid redundancy
  if (pathname === '/about-contact') {
    return null;
  }

  return isMobile ? (
    <MobileStickyCTA />
  ) : (
    <DesktopStickyCTA />
  );
}

function DesktopStickyCTA() {
  return (
    <div className="premium-sticky-cta desktop">
      <Link href="/about-contact#quote" className="sticky-cta-pill">
        <span className="cta-text">Tell us your material</span>
        <span className="cta-arrow">→</span>
      </Link>
    </div>
  );
}

function MobileStickyCTA() {
  return (
    <div className="premium-sticky-cta mobile">
      <Link href="/about-contact#quote" className="sticky-cta-bar">
        <span className="cta-text">Tell us your material</span>
        <span className="cta-arrow">→</span>
      </Link>
    </div>
  );
}
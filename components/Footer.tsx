import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-col footer-brand">
          <div className="footer-logo">
            AMTREOL<span className="footer-dot">.</span>
          </div>
          <p className="footer-tagline">
            Beyond Bags.<br />Engineered Industrial Protection.
          </p>
          <p className="footer-description">
            Custom liner bags, gusset liners, stretch films, shrink films, liner tubes
            and industrial films engineered around your material, process and industry.
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Products</h4>
          <ul className="footer-links">
            <li><Link href="/products#liner-bags">Liner Bags</Link></li>
            <li><Link href="/products#gusset-liner-bags">Gusset Liner Bags</Link></li>
            <li><Link href="/products#stretch-film">Stretch Film</Link></li>
            <li><Link href="/products#shrink-film">Shrink Film</Link></li>
            <li><Link href="/products#liner-tube">Liner Tube</Link></li>
            <li><Link href="/products#custom-industrial-films">Custom Films</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Company</h4>
          <ul className="footer-links">
            <li><Link href="/industries">Industries We Serve</Link></li>
            <li><Link href="/manufacturing-quality">Manufacturing & Quality</Link></li>
            <li><Link href="/about-contact">About & Contact</Link></li>
            <li><Link href="/about-contact#quote">Request Quote</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Production Notes</h4>
          <ul className="footer-notes">
            <li>Minimum: 50 kg each size</li>
            <li>Custom micron & size</li>
            <li>Color options available</li>
            <li>Original COA dispatch-wise</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-divider" />
        <div className="footer-copyright">
          <span>© {currentYear} Amtreol Enterprise.</span>
          <span className="copyright-separator">•</span>
          <span>All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}


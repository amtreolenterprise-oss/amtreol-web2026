import Link from "next/link";
import { CONTACT, COMPANY, whatsappLink, telLink, mailLink } from "@/lib/site";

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
            {COMPANY.iso.standard} certified manufacturer of custom liner bags, gusset liners,
            stretch films, shrink films, liner tubes and industrial films — engineered around
            your material, process and industry.
          </p>
          <div className="footer-iso">
            <span className="footer-iso-mark">ISO</span>
            <span>{COMPANY.iso.standard}</span>
          </div>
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
          <h4 className="footer-heading">Contact</h4>
          <ul className="footer-links">
            <li>
              <a href={telLink()}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <a href={mailLink("Website Inquiry", "Hello Amtreol Enterprise,\n\nI want to discuss a packaging requirement.")}>{CONTACT.email}</a>
            </li>
            <li>
              <a href={whatsappLink("Hello Amtreol Enterprise, I want to discuss a packaging requirement.")} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
            </li>
            <li className="footer-note">{CONTACT.address}</li>
            <li className="footer-note">{CONTACT.hours}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-divider" />
        <div className="footer-copyright">
          <span>© {currentYear} {COMPANY.name}.</span>
          <span className="copyright-separator">•</span>
          <span>All rights reserved.</span>
          <span className="copyright-separator">•</span>
          <span>{COMPANY.iso.standard} Certified</span>
        </div>
      </div>
    </footer>
  );
}

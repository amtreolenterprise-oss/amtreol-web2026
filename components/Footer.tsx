import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer">
      <div className="cols">
        <div>
          <div className="logo" style={{ fontSize: "1.3rem", marginBottom: 14 }}>
            AMTREOL<span style={{ color: "var(--accent)" }}>.</span>
          </div>
          <p style={{ maxWidth: 340, fontSize: "0.92rem" }}>
            Beyond Bags. Engineered Industrial Protection. Custom liner bags,
            films and roll-form packaging engineered around your material,
            process and industry.
          </p>
        </div>
        <div>
          <h4>Products</h4>
          <ul>
            <li><Link href="/products#liner-bags">Liner Bags</Link></li>
            <li><Link href="/products#gusset-liner-bags">Gusset Liner Bags</Link></li>
            <li><Link href="/products#stretch-film">Stretch Film</Link></li>
            <li><Link href="/products#shrink-film">Shrink Film</Link></li>
            <li><Link href="/products#liner-tube">Liner Tube</Link></li>
            <li><Link href="/products#custom-industrial-films">Custom Films</Link></li>
          </ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link href="/industries">Industries We Serve</Link></li>
            <li><Link href="/manufacturing-quality">Manufacturing & Quality</Link></li>
            <li><Link href="/about-contact">About & Contact</Link></li>
            <li><Link href="/about-contact#quote">Request Quote</Link></li>
          </ul>
        </div>
        <div>
          <h4>Production Notes</h4>
          <ul>
            <li>Minimum custom production: 50 kg each size</li>
            <li>Custom size, micron & color</li>
            <li>Sample photo accepted</li>
            <li>Original COA provided dispatch-wise</li>
          </ul>
        </div>
      </div>
      <div className="bottom">
        <span>© {new Date().getFullYear()} Amtreol Enterprise. All rights reserved.</span>
        <span>Industrial Packaging Solutions</span>
      </div>
    </footer>
  );
}

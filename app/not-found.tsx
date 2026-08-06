import Link from "next/link";

/** 404 fallback — readable, on-brand, keeps the header/CTA usable. */
export default function NotFound() {
  return (
    <main
      className="section"
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        paddingTop: 150,
        paddingBottom: 120
      }}
    >
      <div style={{ maxWidth: 620 }}>
        <div className="eyebrow" style={{ justifyContent: "center" }}>
          404
        </div>
        <h1 style={{ marginTop: 16 }}>Page not found.</h1>
        <p style={{ margin: "16px auto 28px", lineHeight: 1.7 }}>
          The page you&apos;re looking for doesn&apos;t exist or has moved.
          Let&apos;s get you back on track.
        </p>
        <Link className="button primary" href="/">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

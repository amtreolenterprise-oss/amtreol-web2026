export function Marquee({ items }: { items: readonly string[] }) {
  const row = items.map((item) => <span key={item}>{item}</span>);
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {row}
        {items.map((item) => (
          <span key={`${item}-2`}>{item}</span>
        ))}
      </div>
    </div>
  );
}

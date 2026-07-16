import { Reveal } from "@/components/Reveal";

export function SectionHeader({
  eyebrow,
  title,
  lead
}: {
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <Reveal>
      <div className="eyebrow">{eyebrow}</div>
      <h2 style={{ maxWidth: 820 }}>{title}</h2>
      {lead && <p style={{ maxWidth: 640, marginTop: 16, fontSize: "1.05rem" }}>{lead}</p>}
    </Reveal>
  );
}

export function NihoBand({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <span
      aria-hidden
      className={`triangle-band block h-3 w-full ${flip ? "rotate-180" : ""} ${className}`}
    />
  );
}

export function PatternHem({ motif }: { motif: "wave" | "diamond" }) {
  return (
    <div className={`shop-pattern-hem hem-${motif}`} aria-hidden="true">
      <span className="flower-stamp" />
    </div>
  );
}

export function SectionTitle({
  kicker,
  title,
  as: Tag = "h2",
}: {
  kicker: string;
  title: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="mb-10">
      <p className="text-reef text-xs font-semibold tracking-[0.3em] uppercase">{kicker}</p>
      <Tag className="gold-lettering font-display mt-1 w-fit max-w-full text-5xl tracking-wide md:text-6xl">{title}</Tag>
      <div className="title-flourish mt-3" aria-hidden="true">
        <NihoBand className="!w-20" />
        <span className="flower-stamp" />
      </div>
    </div>
  );
}

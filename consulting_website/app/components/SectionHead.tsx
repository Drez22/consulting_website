// Consistent section header: mono eyebrow, bold headline, optional lede.
export default function SectionHead({
  eyebrow,
  title,
  lede,
  id,
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Tag id={id} className={`${Tag === "h1" ? "display" : "h2"} ${eyebrow ? "mt-5" : ""}`}>
        {title}
      </Tag>
      {lede && <div className="lede mt-6 max-w-2xl muted">{lede}</div>}
    </div>
  );
}

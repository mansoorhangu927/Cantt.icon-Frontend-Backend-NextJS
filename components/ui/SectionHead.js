export default function SectionHead({ eyebrow, eyebrowClass = "", title, lede, className = "block-head center" }) {
  return (
    <div className={className}>
      {eyebrow ? <p className={eyebrowClass ? `eyebrow ${eyebrowClass}` : "eyebrow"}>{eyebrow}</p> : null}
      {title ? <h2 className="display">{title}</h2> : null}
      {lede ? <p className="lede">{lede}</p> : null}
    </div>
  );
}

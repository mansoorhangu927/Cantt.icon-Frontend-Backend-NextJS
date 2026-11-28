export function Stat({ icon, iconWidth = 50, iconHeight = 50, wrapIcon = false, label, children }) {
  const image = icon ? <img src={icon} alt="" width={iconWidth} height={iconHeight} /> : null;

  return (
    <div className="stat">
      {image ? (wrapIcon ? <span className="stat-icon">{image}</span> : image) : null}
      <span>
        {label ? (
          <>
            <span className="stat-label">{label}</span>
            <br />
          </>
        ) : null}
        {children}
      </span>
    </div>
  );
}

export default function StatList({ items, ruleHeight = 123 }) {
  return items.map((item, index) => (
    <span key={item.id || item.label || (typeof item.text === "string" ? item.text : index)} style={{ display: "contents" }}>
      {index > 0 ? <img className="stat-rule" src="/assets/divider.svg" alt="" width="1" height={ruleHeight} /> : null}
      <Stat icon={item.icon} iconWidth={item.iconWidth} iconHeight={item.iconHeight} wrapIcon={item.wrapIcon} label={item.label}>
        {item.text}
      </Stat>
    </span>
  ));
}

import SiteNav from "./SiteNav";

export default function PageHero({ image = "/assets/hero.webp", plain = false, eyebrow, title, accent, children, stats, statsWide = false, media }) {
  return (
    <header className={`hero page-hero${plain ? " is-plain" : ""}`}>
      {plain ? null : (
        <>
          <img className="hero-media" src={image} alt="" />
          <div className="hero-shade" />
          <div className="hero-fade" />
          <div className="hero-top" />
        </>
      )}
      <SiteNav />
      <div className={`hero-copy${media ? " is-split" : ""}`}>
        <div className="hero-main">
          {eyebrow ? <p className="kicker">{eyebrow}</p> : null}
          <h1>
            {title}{accent ? <> <span>{accent}</span></> : null}
          </h1>
          {children}
          {media && stats ? <div className="hero-stats inline-stats">{stats}</div> : null}
        </div>
        {media}
      </div>
      {!media && stats ? <div className={`hero-stats${statsWide ? " is-wide" : ""}`}>{stats}</div> : null}
    </header>
  );
}

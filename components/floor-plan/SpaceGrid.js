export default function SpaceGrid({ spaces, onRequest }) {
  return (
    <div className="floor-grid">
      {spaces.map((space) => (
        <article className="floor-card" key={space.title}>
          <div className="space-photo">
            <img className={space.imageClass} src={space.image} alt={space.alt} />
            <span className="pill">{space.pill}</span>
          </div>
          <div className="space-body">
            <div>
              <h3>{space.title}</h3>
              <p className="intro">{space.body}</p>
            </div>
            <button className="btn" type="button" onClick={() => onRequest(space.interest)}>Request Availability</button>
          </div>
        </article>
      ))}
    </div>
  );
}

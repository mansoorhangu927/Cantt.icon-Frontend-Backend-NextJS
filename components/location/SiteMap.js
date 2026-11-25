const MAP_SRC = "https://maps.google.com/maps?q=34.007778,71.545833&z=16&output=embed";

export default function SiteMap() {
  return (
    <div className="map">
      <iframe
        title="Cantt Icon Corporate Square, 28 The Mall, Peshawar Cantt"
        src={MAP_SRC}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

export const MAP_URL = "https://share.google/aeLiYrVCTvZh8AeRS";
const MAP_SRC = `https://maps.google.com/maps?q=${encodeURIComponent("Cantt Icon Corporate Square Peshawar")}&z=16&output=embed`;

export default function SiteMap() {
  return (
    <div className="map">
      <iframe
        title="Cantt Icon Corporate Square, Peshawar"
        src={MAP_SRC}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}

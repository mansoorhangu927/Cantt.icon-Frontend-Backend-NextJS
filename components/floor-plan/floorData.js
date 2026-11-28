export const floors = [
  { id: "lower", name: "Lower Ground", schematic: "Lower Ground" },
  { id: "ground", name: "Ground Floor", schematic: "Ground Floor" },
  { id: "first", name: "1st Floor", schematic: "Level 1", mark: ["1", "st"] },
  { id: "second", name: "2nd Floor", schematic: "Level 2", mark: ["2", "nd"] },
];

export const highlights = [
  { icon: "/assets/floor-food-icon.svg", label: "Food Court" },
  { icon: "/assets/floor-gaming-icon.svg", label: "Gaming Zone" },
  { icon: "/assets/floor-dining-icon.svg", label: "Family Dining" },
];

export const heroStats = [
  { icon: "/assets/floor-units.svg", text: "278 Units Available" },
  { icon: "/assets/floor-frontage.svg", text: "180 Ft. Mall Road Frontage" },
  { icon: "/assets/floor-ceiling.svg", text: "14 Ft Clear Ceiling Height" },
  { icon: "/assets/floor-secure.svg", text: "24/7 Secure Environment" },
];

export const factStats = [
  { icon: "/assets/floor-units.svg", text: "278 Units Available" },
  { icon: "/assets/overview-handover.svg", text: "42 Months Handover" },
  { icon: "/assets/icon-location.svg", text: "Peshawar Cantt" },
  { icon: "/assets/floor-secure.svg", text: "24/7 Secure" },
];

export const spaces = [
  {
    interest: "office",
    image: "/assets/floor-offices.jpg",
    imageClass: "cover is-office",
    alt: "High-speed lifts at Cantt Icon",
    pill: "Lower ground to 2nd Floor",
    title: "Corporate Offices",
    body: "Spaces thoughtfully planned to meet diverse business and professional requirements",
  },
  {
    interest: "shop",
    image: "/assets/floor-shops.jpg",
    imageClass: "cover",
    alt: "Cantt Icon grand reception",
    pill: "3rd Floor & Above",
    title: "Commercial Shops",
    body: "Retail spaces designed to support a wide range of commercial activities and business ventures",
  },
];

export function floorMark(floor, suffix = " Floor") {
  if (!floor.mark) return floor.name;
  return (
    <>
      {floor.mark[0]}
      <sup>{floor.mark[1]}</sup>
      {suffix}
    </>
  );
}

"use client";

import { usePathname } from "next/navigation";

const href = "https://wa.me/923000999981?text=Hello%2C%20I%20am%20interested%20in%20Cantt%20Icon%20Corporate%20Square";

export default function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <a className="whatsapp-float" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <img src="/assets/share-whatsapp.svg" alt="" width="42" height="42" />
    </a>
  );
}

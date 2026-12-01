import { Montserrat } from "next/font/google";
import Motion from "@/components/Motion";
import VisitTracker from "@/components/VisitTracker";
import WhatsAppButton from "@/components/WhatsAppButton";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cantticon.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Cantt Icon Corporate Square | Peshawar Cantt",
  description:
    "A prime business destination in Peshawar Cantt, bringing retail and corporate spaces together.",
  openGraph: {
    title: "Cantt Icon Corporate Square",
    description:
      "A prime business destination in Peshawar Cantt, bringing retail and corporate spaces together.",
    url: "/",
    siteName: "Cantt Icon Corporate Square",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Cantt Icon Corporate Square at The Mall, Peshawar Cantt",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cantt Icon Corporate Square",
    description:
      "A prime business destination in Peshawar Cantt, bringing retail and corporate spaces together.",
    images: ["/og.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <Motion />
        <VisitTracker />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}

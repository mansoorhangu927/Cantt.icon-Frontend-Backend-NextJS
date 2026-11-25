import { Montserrat } from "next/font/google";
import Motion from "@/components/Motion";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "Cantt Icon Corporate Square | Peshawar Cantt",
  description:
    "A prime business destination in Peshawar Cantt, bringing retail and corporate spaces together.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <Motion />
        {children}
      </body>
    </html>
  );
}

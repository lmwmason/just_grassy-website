import type { Metadata } from "next";
import { Bodoni_Moda, Barlow_Condensed } from "next/font/google";
import "./prototypes.css";
import "./portfolio-content.css";
import "./terrain-exhibit.css";
const editorial = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--proto-serif",
  display: "swap",
});
const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--proto-condensed",
  display: "swap",
});
export const metadata: Metadata = {
  title: "Design previews",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`${editorial.variable} ${condensed.variable} prototype-route`}
      data-prototype
    >
      {children}
    </div>
  );
}

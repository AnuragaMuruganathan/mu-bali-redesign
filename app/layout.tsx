import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Mû Boutique Resort & Spa | Bingin, Bali",
  description: "Ocean-view bungalows, private villas, cliffside dining, spa and yoga at Mû Boutique Resort & Spa in Bingin, Bali.",
  openGraph: {
    title: "Mû Boutique Resort & Spa",
    description: "A hidden sanctuary above the waves in Bingin, Bali.",
    images: [{ url: "/images/hero-ocean-1600.webp", width: 1600, height: 1066 }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F2F8FC",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#content">Skip to content</a>
        {children}
      </body>
    </html>
  );
}

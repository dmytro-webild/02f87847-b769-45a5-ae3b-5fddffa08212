import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'Almas Barbershop Karlsruhe – Präzision. Stil. Perfektion.',
  description: 'Exklusiver Herrenfriseur in Karlsruhe: Moderne und klassische Haarschnitte, professionelles Bartstyling und erstklassiger Service. Erleben Sie Luxus in der Herrenpflege.',
  keywords: ["Barbershop Karlsruhe, Herrenfriseur Karlsruhe, Fade Karlsruhe, Bartstyling Karlsruhe, Barber Karlsruhe, Friseur Karlsruhe Herren, Almas Barbershop"],
  openGraph: {
    "title": "Almas Barbershop Karlsruhe – Präzision. Stil. Perfektion.",
    "description": "Exklusiver Herrenfriseur in Karlsruhe: Moderne und klassische Haarschnitte, professionelles Bartstyling und erstklassiger Service. Erleben Sie Luxus in der Herrenpflege.",
    "url": "https://www.almasbarbershop.de",
    "siteName": "Almas Barbershop",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/side-view-leather-barber-shop-chair_23-2148242807.jpg",
        "alt": "Luxuriöser Barbershop Innenraum"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Almas Barbershop Karlsruhe – Präzision. Stil. Perfektion.",
    "description": "Exklusiver Herrenfriseur in Karlsruhe: Moderne und klassische Haarschnitte, professionelles Bartstyling und erstklassiger Service. Erleben Sie Luxus in der Herrenpflege.",
    "images": [
      "http://img.b2bpic.net/free-photo/side-view-leather-barber-shop-chair_23-2148242807.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

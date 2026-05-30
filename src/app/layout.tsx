import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'Wanderlust Journeys | Your Next Adventure Awaits',
  description: 'Discover unforgettable tours and premium car rentals for your next travel adventure with Wanderlust Journeys. Explore the world\'s best destinations.',
  keywords: ["travel, tours, car rental, adventure, vacation, destinations, luxury travel, guided tours"],
  openGraph: {
    "title": "Wanderlust Journeys | Your Next Adventure Awaits",
    "description": "Discover unforgettable tours and premium car rentals for your next travel adventure with Wanderlust Journeys.",
    "url": "https://www.wanderlustjourneys.com",
    "siteName": "Wanderlust Journeys",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/parents-holds-little-son-their-arms-lying-tent_1304-4884.jpg",
        "alt": "Scenic travel destination with people exploring"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Wanderlust Journeys | Your Next Adventure Awaits",
    "description": "Discover unforgettable tours and premium car rentals for your next travel adventure with Wanderlust Journeys.",
    "images": [
      "http://img.b2bpic.net/free-photo/parents-holds-little-son-their-arms-lying-tent_1304-4884.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"]
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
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

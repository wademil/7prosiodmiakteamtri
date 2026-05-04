import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Zaktualizowane meta dane
export const metadata: Metadata = {
  title: "7ProSiódmiakTeam",
  description:
    "Profesjonalna drużyna triathlonowa z opieką trenerską zarówno dla zawodników amatorów, jak i profesjonalnych, z bieganiem lub triathlonem.",
  openGraph: {
    title: "7ProSiódmiakTeam",
    description:
      "Profesjonalna drużyna triathlonowa z opieką trenerską zarówno dla zawodników amatorów, jak i profesjonalnych, z bieganiem lub triathlonem.",
    type: "website",
    url: "https://twoja-strona.com", // podmień na swój live URL
    images: [
      {
        url: "/images/og-image.jpg", // grafika reprezentująca Twój klub
        width: 1200,
        height: 630,
        alt: "7ProSiódmiakTeam - Drużyna Triathlonowa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "7ProSiódmiakTeam",
    description:
      "Profesjonalna drużyna triathlonowa z opieką trenerską zarówno dla zawodników amatorów, jak i profesjonalnych, z bieganiem lub triathlonem.",
    images: ["/images/og-image.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="bg-black text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
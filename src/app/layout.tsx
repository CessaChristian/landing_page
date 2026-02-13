import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anakpanahkopi.example"),
  title: "Anak Panah Kopi Salatiga | Open 24 Hours",
  description:
    "Informasi lengkap Anak Panah Kopi Salatiga, kafe 24 jam di Salatiga untuk working, studying, dan hangout.",
  icons: {
    icon: "/images/Logo.jpg",
    apple: "/images/Logo.jpg",
  },
  openGraph: {
    title: "Anak Panah Kopi Salatiga",
    description:
      "Informasi menu, suasana, dan lokasi Anak Panah Kopi Salatiga (Jawa Tengah).",
    type: "website",
    locale: "id_ID",
    siteName: "Anak Panah Kopi Salatiga",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anak Panah Kopi Salatiga",
    description: "Open 24 Hours - WFC-friendly - Salatiga, Jawa Tengah",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`dark ${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}

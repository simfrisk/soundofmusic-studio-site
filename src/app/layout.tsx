import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sound Of Music | Torbjorn Toby Frisk",
  description:
    "Modern studio portfolio for Torbjorn Toby Frisk and Sound Of Music, covering music production, TV, film, streaming, podcasts, and Analog Prophet releases.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

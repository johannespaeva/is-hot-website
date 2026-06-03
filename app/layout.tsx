import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "is(h)ot Soest | Take Away Restaurant",
  description: "React, Tailwind und shadcn-kompatible Navigation für is(h)ot Soest.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Kalam:wght@700&family=Knewave&family=Nunito+Sans:wght@400;600;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
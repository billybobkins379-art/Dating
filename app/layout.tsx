import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TShoo",
  description: "TShoo listing interface with profile pages and OpenStreetMap."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

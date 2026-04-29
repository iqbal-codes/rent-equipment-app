import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RentalOps Indonesia",
  description: "Admin rental operations for Indonesian small businesses",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}

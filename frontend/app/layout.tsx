import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "infra_L0224041",
  description:
    "Penugasan Git dan Version Control · Praktikum Rekayasa Sistem Informasi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body
        style={{
          margin: 0,
          fontFamily: "'Inter', 'Space Grotesk', sans-serif",
          background: "linear-gradient(135deg, #f5f3ff 0%, #fef3f0 50%, #f0f9ff 100%)",
        }}
      >
        {children}
      </body>
    </html>
  );
}
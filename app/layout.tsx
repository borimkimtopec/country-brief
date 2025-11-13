import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Country Brief",
  description: "Nepal / Sri Lanka / Pakistan / Bangladesh country brief app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-white text-gray-900">{children}</body>
    </html>
  );
}
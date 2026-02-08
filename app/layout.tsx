import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Mindshift Ventures | Technology Ventures Studio",
  description: "Technology ventures studio building AI-powered products and services. Engineering freedom through technology and innovation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-mono">
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}

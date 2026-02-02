import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mindshift Ventures | Technology Development & Venture Building",
  description: "Mindshift Ventures is a UK-based technology studio building innovative software products and partnering with ambitious founders to bring ideas to life.",
  keywords: ["technology", "software development", "venture building", "UK", "startup", "mobile apps", "web development"],
  authors: [{ name: "Mindshift Ventures" }],
  openGraph: {
    title: "Mindshift Ventures",
    description: "Building the future, one venture at a time.",
    url: "https://mindshiftventures.uk",
    siteName: "Mindshift Ventures",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mindshift Ventures",
    description: "Building the future, one venture at a time.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

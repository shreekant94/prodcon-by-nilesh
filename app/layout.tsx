import type { Metadata } from "next";
import SiteLoader from "./site-loader";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://prodcon-cinematic-hero.nicreative.chatgpt.site"),
  title: "Prodcon Tech Services | Technology, Talent & Digital Solutions",
  description:
    "Dependable technology, talent, infrastructure and digital solutions for organisations, delivered with direct accountability.",
  openGraph: {
    title: "Prodcon Tech Services | Technology, Talent & Digital Solutions",
    description: "Dependable technology, talent, infrastructure and digital solutions for organisations, delivered with direct accountability.",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prodcon Tech Services | Technology, Talent & Digital Solutions",
    description: "Dependable technology, talent, infrastructure and digital solutions for organisations, delivered with direct accountability.",
    images: ["/og.png"],
  },
  icons: {
    icon: [{ url: "/prodcon-favicon.png", sizes: "64x64", type: "image/png" }],
    shortcut: "/prodcon-favicon.png",
    apple: [{ url: "/prodcon-favicon.png", sizes: "64x64", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SiteLoader />
        {children}
      </body>
    </html>
  );
}

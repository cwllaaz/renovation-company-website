import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://apex-renovation.example"),
  title: {
    default: "Apex Renovation Co. | Residential Remodeling & Interior Renovation",
    template: "%s | Apex Renovation Co.",
  },
  description:
    "A professional corporate website demo for a renovation company offering kitchen remodeling, bathroom renovation, whole-home remodeling, and interior upgrades.",
  openGraph: {
    title: "Apex Renovation Co.",
    description:
      "Residential renovation, kitchen remodeling, bathroom upgrades, and interior design support.",
    type: "website",
    images: ["/images/renovation-hero.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col overflow-x-hidden">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Funmilayo Faleye | Product Engineer & Product Designer",
  description:
    "Funmilayo Faleye is a Product Engineer & Product Designer who builds bold, thoughtful digital products with clean design and strong engineering.",
  keywords: [
    "Funmilayo Faleye",
    "Product Engineer",
    "Product Designer",
    "Portfolio",
    "Frontend Engineer",
    "UX/UI Designer",
  ],
  authors: [{ name: "Funmilayo Faleye" }],
  creator: "Funmilayo Faleye",
  openGraph: {
    title: "Funmilayo Faleye | Product Engineer & Product Designer",
    description:
      "Bold, thoughtful digital products built at the intersection of design and engineering.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Funmilayo Faleye | Product Engineer & Product Designer",
    description:
      "Bold, thoughtful digital products built at the intersection of design and engineering.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}

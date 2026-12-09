import type { Metadata } from "next";
import localFont from "next/font/local";
import ColorModeToggle from "@/components/ColorModeToggle";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const gravitySignature = localFont({
  src: "./fonts/Gravity.ttf",
  variable: "--font-signature",
  weight: "400",
});

export const metadata: Metadata = {
  title: "Sumeet Surana",
  description: "Builder at heart. Writer of essays, poetry, and whatever's bouncing around in my head. Photographer when I need to slow down. Father of two little daughters who are the reason I build, and the reason I stop building.",
  openGraph: {
    title: "Sumeet Surana",
    description: "Builder at heart. Writer of essays, poetry, and whatever's bouncing around in my head. Photographer when I need to slow down. Father of two little daughters who are the reason I build, and the reason I stop building.",
    images: [{
      url: '/og-image.jpg',
      width: 1200,
      height: 630,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sumeet Surana",
    description: "Builder at heart. Writer of essays, poetry, and whatever's bouncing around in my head. Photographer when I need to slow down. Father of two little daughters who are the reason I build, and the reason I stop building.",
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Loaded by stylesheet: next/font/google in Next 14.2 fails to build against current Google Fonts URLs. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant:wght@300;400;500&family=Noto+Sans+Devanagari:wght@300;400;500&display=swap"
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${gravitySignature.variable} antialiased`}
      >
        <ColorModeToggle />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://sarowaralam.dev";
const ogImage = `${siteUrl}/opengraph-image.png`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Sarowar Alam - Full Stack Developer | 10+ Years Experience",
  description:
    "Full Stack Web Developer specializing in Laravel, React.js, and PWA development. 10+ years crafting scalable e-commerce solutions at Vasp Technologies.",
  keywords: [
    "Laravel",
    "React",
    "PWA",
    "Full Stack Developer",
    "Vasp Technologies",
    "Guwahati",
  ],
  authors: [{ name: "Sarowar Alam", url: siteUrl }],
  applicationName: "Sarowar Alam Portfolio",
  openGraph: {
    title: "Sarowar Alam - Full Stack Developer | 10+ Years Experience",
    description:
      "Full Stack Web Developer specializing in Laravel, React.js, and PWA development. 10+ years crafting scalable e-commerce solutions at Vasp Technologies.",
    url: siteUrl,
    siteName: "Sarowar Alam Portfolio",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Sarowar Alam - Full Stack Developer Portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sarowar Alam - Full Stack Developer | 10+ Years Experience",
    description:
      "Full Stack Web Developer specializing in Laravel, React.js, and PWA development.",
    images: [ogImage],
  },
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon/favicon.ico", sizes: "any" },
    ],
    apple: "/favicon/apple-touch-icon.png",
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/favicon/android-chrome-192x192.png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/favicon/android-chrome-512x512.png",
      },
    ],
  },
  manifest: "/favicon/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetBrainsMono.variable} font-sans bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100`}
      >
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

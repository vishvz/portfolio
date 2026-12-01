import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SkipToContent from "@/components/SkipToContent";
import TrackClicks from "@/components/TrackClicks";
import { siteUrl, siteDescription } from "@/lib/site";
import { publishedPosts } from "@/content/writing";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0B0D10",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vishvajeetsinh Zala | Full-Stack Software Engineer",
    template: "%s | Vishvajeetsinh Zala",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  description: siteDescription,
  applicationName: "Vishvajeetsinh Zala",
  manifest: "/manifest.json",
  keywords: [
    "Vishvajeetsinh Zala",
    "Vishvajeet Zala",
    "vishvz",
    "Full-Stack Engineer",
    "MERN Stack Developer",
    "Backend Engineer",
    "Ahmedabad Developer",
  ],
  authors: [{ name: "Vishvajeetsinh Zala", url: siteUrl }],
  creator: "Vishvajeetsinh Zala",
  publisher: "Vishvajeetsinh Zala",
  alternates: {
    canonical: "/",
    // RSS link only once there is something in the feed.
    ...(publishedPosts.length && {
      types: { "application/rss+xml": [{ url: "/feed.xml", title: "Writing" }] },
    }),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Vishvajeetsinh Zala | Full-Stack Software Engineer",
    description: siteDescription,
    siteName: "Vishvajeetsinh Zala Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishvajeetsinh Zala | Full-Stack Software Engineer",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "_es7LgcHeMw7Lb56dKpLGuSPzljXX3YcJ_tgppchATE",
    // yandex: 'your-yandex-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <SkipToContent />
        <Header />
        {children}
        <Footer />
        <TrackClicks />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import NavBar from "@/components/NavBar";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://vulcanova.cvp.ovh";
const siteName = "Vulcanova Reborn";
const siteDescription =
  "Fork nieoficjalnej otwartoźródłowej aplikacji dla dzienników elektronicznych";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Vulcanova Reborn",
    template: "%s | Vulcanova Reborn",
  },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "Vulcanova Reborn",
    "Vulcanova",
    "dziennik elektroniczny",
    "Vulcan UONET+",
    "Librus Synergia",
    "EduVulcan",
    "EduVulcan hack",
    "aplikacja mobilna",
    "open source",
    "e-dziennik",
  ],
  authors: [{ name: "Podziemna Organizacja Wulkaniczna" }],
  creator: "Podziemna Organizacja Wulkaniczna",
  publisher: "Podziemna Organizacja Wulkaniczna",
  category: "education",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "/",
    siteName,
    title: "Vulcanova Reborn – otwartoźródłowy klient dzienników elektronicznych",
    description: siteDescription,
    images: [
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "Logo Vulcanova Reborn",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vulcanova Reborn – otwartoźródłowy klient dzienników elektronicznych",
    description: siteDescription,
    images: ["/icon-512.png"],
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <body
        className={`${inter.className} bg-background flex max-w-screen-2xl mx-auto flex-col min-h-screen`}
      >
        <NavBar />
        <div className="flex flex-col flex-grow">{children}</div>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import Features from "@/components/Features";
import screenshot from "../public/screenshot.png";
import discord from "../public/discord.svg";
import mailIcon from "../public/mail-outline.svg";
import downloadIcon from "../public/download.svg";
import lineOrnaments from "../public/lines-ornament.svg";
import triangleOrnaments from "../public/triangles-ornament.svg";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://vulcanova.cvp.ovh/#website",
      url: "https://vulcanova.cvp.ovh/",
      name: "Vulcanova Reborn",
      description:
        "Fork nieoficjalnej otwartoźródłowej aplikacji dla dzienników elektronicznych",
      inLanguage: "pl-PL",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://vulcanova.cvp.ovh/#app",
      name: "Vulcanova Reborn",
      description:
        "Fork nieoficjalnej otwartoźródłowej aplikacji dla dzienników elektronicznych",
      url: "https://vulcanova.cvp.ovh/",
      applicationCategory: "EducationalApplication",
      operatingSystem: "Mobile",
      inLanguage: "pl-PL",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "PLN",
      },
      publisher: {
        "@type": "Organization",
        name: "Podziemna Organizacja Wulkaniczna",
      },
    },
  ],
};

export default function Home() {
  return (
    <div>
      <Script
        src="https://wielkosc.naplet.ovh/script.js"
        data-website-id="bf78a87c-ff35-4054-950d-1d821ec6b84f"
        strategy="afterInteractive"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="flex flex-grow items-center flex-col-reverse md:flex-row justify-center min-h-screen p-5 md:p-10">
        <div className="md:w-1/2 w-full">
          <div className="space-y-9 relative text-center md:text-left">
            <div className="space-y-2 relative">
              <Image
                className="absolute top-0 transform -translate-y-full left-1/2 -translate-x-1/2 pointer-events-none"
                src={triangleOrnaments}
                alt=""
              />
              <h1 className="text-5xl font-bold">Vulcanova Reborn</h1>
              <h2 className="text-2xl">
                Fork nieoficjalnej otwartoźródłowej aplikacji dla dzienników elektronicznych
              </h2>
              <h3 className="text-base">
                Stworzony przez Podziemną Organizację Wulkaniczną,
                <br />
                twórców strony{" "}
                <a
                  href="https://czyvulcanapojebalo.pl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#3F0000] underline hover:no-underline"
                >
                  czyvulcanapojebalo.pl
                </a>
              </h3>
            </div>
            <div className="flex flex-col items-center md:items-start gap-3">
              <a
                href="discord"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="inline-flex items-center gap-3 rounded-xl bg-[#5865F2] px-6 py-3 font-semibold text-white transition hover:bg-[#4752C4]">
                  <Image src={discord} alt="" width={28} height={28} />
                  Dołącz do Discorda POW
                </span>
              </a>
              <a href="mailto:kontakt@czyvulcanapojebalo.pl">
                <span className="inline-flex items-center gap-3 rounded-xl bg-[#3F0000] px-6 py-3 font-semibold text-white transition hover:bg-[#2B0000]">
                  <Image src={mailIcon} alt="" width={28} height={28} />
                  Bezpośredni kontakt e-mail
                </span>
              </a>
              <a
                href="https://github.com/VulcanovaReborn/VulcanovaReborn/releases/latest"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="inline-flex items-center gap-3 rounded-xl bg-primary px-6 py-3 font-semibold text-white transition hover:bg-[#0062CC]">
                  <Image src={downloadIcon} alt="" width={28} height={28} />
                  Pobierz aplikację
                </span>
              </a>
            </div>
            <Image
              src={lineOrnaments}
              alt=""
              className="absolute pointer-events-none left-1/2 -translate-x-1/2 hidden md:block transform md:left-0 md:transform-none"
            />
          </div>
        </div>
        <div className="md:w-1/2 w-full relative">
          <Image
            src={screenshot}
            alt="Zrzut ekranu aplikacji mobilnej Vulcanova Reborn"
            loading="eager"
            className="transform rotate-12 md:max-w-[400px] max-w-[200px] mx-auto"
          />
        </div>
      </main>
      <Features />
    </div>
  );
}

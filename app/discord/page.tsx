import type { Metadata } from "next";

const discordUrl = "https://discord.com/invite/D7uNYCvs7y";

export const metadata: Metadata = {
  title: "Discord",
  description: "Dołącz do serwera Discord aplikacji Vulcanova Reborn.",
  alternates: {
    canonical: "/discord",
  },
  robots: {
    index: false,
  },
};

export default function DiscordRedirect() {
  return (
    <main className="flex flex-grow flex-col items-center justify-center p-5 text-center">
      <meta httpEquiv="refresh" content={`0;url=${discordUrl}`} />
      <h1 className="text-3xl font-bold">Przekierowujemy Cię na Discorda...</h1>
      <p className="mt-4 text-lg text-[#4B4B4B]">
        Nic się nie dzieje?{" "}
        <a href={discordUrl} className="text-[#3F0000] underline">
          Otwórz zaproszenie ręcznie
        </a>
      </p>
    </main>
  );
}

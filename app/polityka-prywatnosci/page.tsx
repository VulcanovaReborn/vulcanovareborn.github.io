import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Zasady przetwarzania i ochrony danych osobowych w aplikacji Vulcanova Reborn.",
  alternates: {
    canonical: "/polityka-prywatnosci",
  },
  openGraph: {
    title: "Polityka prywatności | Vulcanova Reborn",
    description:
      "Zasady przetwarzania i ochrony danych osobowych w aplikacji Vulcanova Reborn.",
    url: "/polityka-prywatnosci",
  },
};

export default function PrivacyPolicy() {
  return (
    <main className="flex-grow px-5 py-10 md:px-10">
      <Script
        src="https://wielkosc.naplet.ovh/script.js"
        data-website-id="bf78a87c-ff35-4054-950d-1d821ec6b84f"
        strategy="afterInteractive"
      />
      <article className="mx-auto max-w-3xl space-y-6">
        <h1 className="text-4xl font-bold">Polityka prywatności</h1>
        <p>
          Niniejsza Polityka Prywatności określa sposób zbierania, przetwarzania
          i przechowywania danych osobowych koniecznych do realizacji usług
          świadczonych za pośrednictwem aplikacji mobilnej Vulcanova Reborn (zwanej
          dalej „Aplikacją”).
        </p>
        <ol className="list-decimal space-y-4 pl-6">
          <li>
            <p>Aplikacja umożliwia odczyt danych z dzienników:</p>
            <ol className="list-[lower-alpha] space-y-1 pl-6 pt-1">
              <li>Vulcan UONET+,</li>
              <li>Librus Synergia,</li>
              <li>EduVulcan,</li>
            </ol>
          </li>
          <li>
            Dane zebrane z dzienników są przechowywane lokalnie na urządzeniu
            użytkownika.
          </li>
          <li>
            <p>
              W celach diagnostycznych oraz statystycznych Aplikacja zbiera za
              pomocą usługi AppCenter firmy Microsoft dane takie jak:
            </p>
            <ol className="list-[lower-alpha] space-y-1 pl-6 pt-1">
              <li>raporty błędów,</li>
              <li>anonimowe statystyki sesji użytkownika.</li>
            </ol>
          </li>
          <li>
            Polityka Prywatności może w przyszłości ulegać zmianie, o czym
            użytkownicy Aplikacji zostaną poinformowani w Aplikacji. Ostatnia
            zmiana: 01.01.2027 r.
          </li>
          <li>
            Wszelkie pytania oraz wątpliwości odnośnie Polityki Prywatności
            należy kierować na adres e-mail{" "}
            <a
              className="text-primary hover:underline"
              href="mailto:kontakt@czyvulcanapojebalo.pl"
            >
              kontakt@czyvulcanapojebalo.pl
            </a>
          </li>
        </ol>
      </article>
    </main>
  );
}

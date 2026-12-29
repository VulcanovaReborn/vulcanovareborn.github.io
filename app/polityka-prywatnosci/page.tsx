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
            Aplikacja umożliwia odczyt danych z dzienników elektronicznych, do
            których użytkownik się zaloguje, oraz wykonywanie w nich działań na
            jego polecenie, takich jak wysłanie wiadomości lub usprawiedliwienia.
          </li>
          <li>
            Aplikacja łączy się z dziennikiem bezpośrednio, bez pośrednictwa
            serwerów twórców Aplikacji. Dane logowania są wysyłane wyłącznie do
            wybranego dziennika. Niektóre dzienniki otrzymują przy logowaniu
            także nazwę lub model urządzenia. Dane w samym dzienniku są
            przetwarzane na zasadach określonych przez jego dostawcę i szkołę
            lub uczelnię.
          </li>
          <li>
            Dane pobrane z dziennika, własne wpisy oraz zdjęcie profilowe są
            przechowywane lokalnie na urządzeniu użytkownika, a dane logowania w
            pęku kluczy systemu. Twórcy Aplikacji nie mają do nich dostępu. Dane
            te mogą znaleźć się w kopii zapasowej urządzenia, jeżeli użytkownik
            ją wykonuje.
          </li>
          <li>
            Wylogowanie się z konta w Aplikacji usuwa z urządzenia dane tego
            konta. Warto to zrobić przed odinstalowaniem Aplikacji, ponieważ
            system może zachować dane logowania w pęku kluczy.
          </li>
          <li>
            Aplikacja używa aparatu tylko do skanowania kodów QR, a biblioteki
            zdjęć tylko do wyboru zdjęcia profilowego i zapisywania
            udostępnianych obrazów. Zdjęcia nie są przesyłane twórcom Aplikacji.
          </li>
          <li>
            <p>
              W celach diagnostycznych oraz statystycznych Aplikacja wysyła na
              serwer prowadzony przez jej twórców:
            </p>
            <ol className="list-[lower-alpha] space-y-1 pl-6 pt-1">
              <li>
                informacje potrzebne do liczenia użytkowników: losowy
                identyfikator urządzenia nadany przez Aplikację, rodzaj i wersję
                systemu, wersję Aplikacji oraz rodzaje używanych dzienników,
              </li>
              <li>
                raporty błędów i awarii: rodzaj błędu, miejsce jego wystąpienia
                w kodzie, rodzaj i wersję systemu, wersję Aplikacji oraz, przy
                włączonym liczeniu użytkowników, ten sam identyfikator.
              </li>
            </ol>
          </li>
          <li>
            Informacje z punktu 6 nie zawierają danych logowania, danych z
            dziennika ani treści komunikatów błędów. Identyfikator nie wskazuje,
            kim jest użytkownik. Twórcy Aplikacji mogą go z nim powiązać tylko
            wtedy, gdy użytkownik sam im go poda, na przykład zgłaszając
            problem.
          </li>
          <li>
            Liczenie użytkowników, raporty błędów i raporty awarii są domyślnie
            włączone. Każde z nich można osobno wyłączyć na pierwszym ekranie
            Aplikacji, zanim cokolwiek z punktu 6 zostanie wysłane, a także
            później w ustawieniach.
          </li>
          <li>
            Informacje służące do liczenia użytkowników są usuwane po roku od
            ostatniego zgłoszenia z danego urządzenia, a raporty błędu po 90
            dniach od jego ostatniego wystąpienia u któregokolwiek z
            użytkowników. Adres IP nie jest zapisywany razem z tymi
            informacjami.
          </li>
          <li>
            Aplikacja pobiera z tego samego serwera komunikaty od twórców, na
            przykład o przerwach technicznych. Nie przesyła przy tym danych
            użytkownika, a pasujące komunikaty wybiera na urządzeniu.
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

import Image from "next/image";

type Feature = {
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

const imageAlt = "Ekran aplikacji Vulcanova Reborn";

const features: Feature[] = [
  {
    name: "Ile mogę opuścić?",
    description:
      "Sprawdź, ile lekcji z każdego przedmiotu możesz jeszcze opuścić, zanim frekwencja spadnie poniżej 50%. Jeśli już jesteś pod progiem, zobaczysz, ilu obecności brakuje.",
    image: "/obecnosc.png",
    imageAlt,
  },
  {
    name: "Własne sprawdziany i zadania domowe",
    description:
      "Nauczyciel nie wpisał sprawdzianu do dziennika? Dodaj go samodzielnie: wybierz przedmiot i termin, a w opisie zanotuj, czego się nauczyć.",
    image: "/wlasnywpis.png",
    imageAlt,
  },
  {
    name: "Symulator ocen",
    description:
      "Zastanawiasz się, czy kolejna jedynka ze sprawdzanu uniemożliwi ci klasyfikację? Dodaj przykładowe oceny i zobacz, jak zmieni się Twoja średnia.", 
    image: "/symulator-ocen.png",
    imageAlt,
  },
  {
    name: "Eksport planu do PDF",
    description:
      "Zapisz plan lekcji jako plik PDF, który możesz wydrukować lub wysłać znajomym. Nie musisz już szukać planów z kotkami i ręcznie ich wypełniać.",
    image: "/eksport-planu.png",
    imageAlt,
  },
  {
    name: "Podstawowe funkcjonalności bez paywalla",
    description:
      "Czytaj wiadomości i usprawiedliwiaj nieobecności bezpośrednio w aplikacji, bez opłat i subskrypcji.",
    image: "/usprawiedliwianie.png",
    imageAlt,
  },
  {
    name: "Szanujemy Twoją prywatność",
    description:
      "Spośród konkurencyjnych aplikacji zbieramy najmniej danych. Anonimową analitykę możesz wyłączyć w dowolnym momencie.",
    image: "/analityka.png",
    imageAlt,
  },
];

export default function Features() {
  return (
    <section
      id="funkcje"
      aria-labelledby="funkcje-heading"
      className="scroll-mt-20 px-5 py-16 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="funkcje-heading"
          className="text-4xl font-bold text-[#3F0000] md:text-5xl"
        >
          Funkcje
        </h2>
      </div>
      <div className="mx-auto mt-12 max-w-5xl space-y-16 md:mt-16 md:space-y-24">
        {features.map((feature, index) => (
          <article
            key={feature.name}
            className={`flex flex-col items-center gap-6 md:gap-16 ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            <div className="w-full md:w-1/2">
              <Image
                src={feature.image}
                alt={feature.imageAlt}
                width={1080}
                height={1920}
                className="mx-auto h-auto w-full max-w-[240px] md:max-w-[320px]"
              />
            </div>
            <div className="w-full text-center md:w-1/2 md:text-left">
              <h3 className="text-3xl font-bold text-[#3F0000] md:text-4xl">
                {feature.name}
              </h3>
              <p className="mx-auto mt-4 max-w-md text-lg text-[#4B4B4B] md:mx-0">
                {feature.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

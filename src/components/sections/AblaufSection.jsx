import ArrowLink from "../ArrowLink";

const SCHRITTE = [
  {
    title: "Datei, Skizze oder Idee schicken",
    text: "Ich prüfe, ob sich das Teil drucken lässt, und wähle den Werkstoff nach Belastung, Temperatur und Einsatzort.",
  },
  {
    title: "Angebot bekommen",
    text: "Mit Preis und Materialempfehlung. Die Anfrage ist unverbindlich, ohne deine Zusage wird nichts gedruckt.",
  },
  {
    title: "Teil erhalten",
    text: "Gedruckt, geprüft, verpackt und verschickt. Bezahlt wird per Überweisung auf Rechnung.",
  },
];

export default function AblaufSection() {
  return (
    <section className="grid gap-10 pt-20 sm:pt-24 lg:grid-cols-[4fr_8fr] lg:gap-12 lg:pt-32">
      <div>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">So läuft ein Druckauftrag</h2>
        <ArrowLink to="/service" className="mt-5">
          Ablauf im Detail
        </ArrowLink>
      </div>

      <ol className="divide-y divide-neutral-800 border-y border-neutral-800">
        {SCHRITTE.map((schritt, i) => (
          <li key={schritt.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-6 sm:grid-cols-[4rem_1fr] sm:py-7">
            <span className="font-display text-3xl font-semibold leading-none text-accent sm:text-4xl">{i + 1}</span>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{schritt.title}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-neutral-300">{schritt.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

import { Link } from "react-router-dom";
import { Arrow } from "../ArrowLink";
import { minPriceLabel } from "./FactsBar";

// Die drei Anliegen, mit denen jemand auf die Seite kommt. Nur echte Fotos.
const WEGE = [
  {
    to: "/service",
    image: "/3D-Druck_Adapterstutzen_Waescheschacht_DN250.webp",
    alt: "Gedruckter Adapterstutzen DN250, in die Wand eingebaut",
    title: "Teil drucken lassen",
    text: "Du schickst eine STL- oder STEP-Datei, eine Skizze oder nur die Idee. Du bekommst ein Angebot mit passendem Werkstoff.",
    link: "Zum 3D-Druck",
  },
  {
    to: "/fertigteile",
    image: "/Honda_XRV_RD07_Spritzschutz_Schwinge_hinten.webp",
    alt: "Gedruckter Spritzschutz, montiert an einer Honda XRV750",
    title: "Fertigteil bestellen",
    text: `Ersatz- und Zubehörteile für VW Bus und Honda XRV750, fertig konstruiert und auf Bestellung gedruckt. Festpreis ab ${minPriceLabel}.`,
    link: "Zu den Fertigteilen",
  },
  {
    to: "/artworks",
    image: "/Artwork_E46_Wand.webp",
    alt: "3D-Artwork eines BMW E46 an einer weißen Wand",
    title: "Foto als 3D-Artwork",
    text: "Dein Auto, dein Haus, dein Hund: Aus einem Foto wird ein gedrucktes Relief für die Wand, schwarz-weiß ab 9,99 €.",
    link: "Zu den Artworks",
  },
];

export default function LeistungenSection() {
  return (
    <section id="leistungen" className="scroll-mt-24 pt-16 sm:pt-20 lg:pt-24">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Was brauchst du?</h2>

      <ul className="mt-8 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-10 lg:gap-8">
        {WEGE.map((weg) => (
          <li key={weg.to}>
            <Link to={weg.to} className="group flex h-full flex-col">
              <div className="aspect-[4/3] overflow-hidden rounded-lg bg-neutral-900 md:aspect-[4/5] lg:aspect-square">
                <img src={weg.image} alt={weg.alt} loading="lazy" className="h-full w-full scale-105 object-cover" />
              </div>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight">{weg.title}</h3>
              <p className="mt-2 leading-relaxed text-neutral-300">{weg.text}</p>
              <span className="mt-auto inline-flex items-center gap-2 pt-4 font-medium text-white transition-colors group-hover:text-accent-light">
                {weg.link}
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

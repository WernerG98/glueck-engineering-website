import { Link } from "react-router-dom";
import ArrowLink from "../ArrowLink";
import fertigteile from "../../data/fertigteile";

// Vorschau: die ersten vier Teile mit Bild
const PREVIEW = fertigteile.filter((item) => item.studio || item.image).slice(0, 4);

export default function FertigteileTeaserSection() {
  return (
    <section className="pt-20 sm:pt-24 lg:pt-32">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Fertigteile</h2>
        <ArrowLink to="/fertigteile">Alle {fertigteile.length} Teile</ArrowLink>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
        {PREVIEW.map((item) => (
          <li key={item.id}>
            <Link to="/fertigteile" className="group flex h-full flex-col">
              <div className="aspect-square overflow-hidden rounded-lg bg-neutral-900">
                <img
                  src={item.studio?.image ?? item.image}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover brightness-125"
                />
              </div>
              <span className="mt-4 text-sm text-neutral-400">{item.vehicles.join(", ")}</span>
              <span className="mt-1 line-clamp-2 font-medium leading-snug text-neutral-100 transition-colors group-hover:text-white">{item.name}</span>
              <span className="mt-auto pt-2 font-display text-lg font-semibold text-accent">{item.price}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

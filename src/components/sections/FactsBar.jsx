import materials from "../../data/materials";
import fertigteile from "../../data/fertigteile";

// Günstigster Fertigteil-Preis aus den Daten, damit die Zahl nie veraltet
const minPrice = Math.min(
  ...fertigteile.map((item) => parseFloat(item.price.replace(/[^\d,]/g, "").replace(",", "."))).filter(Number.isFinite)
);
export const minPriceLabel = `${minPrice.toFixed(2).replace(".", ",")} €`;

const FACTS = [
  { value: "33 × 32,5 × 32 cm", label: "größtes Bauteil in einem Stück" },
  { value: `${materials.length} Werkstoffe`, label: "von PLA bis PPS-CF" },
  { value: "6 Farben", label: "maximal je 3D-Artwork" },
  { value: `ab ${minPriceLabel}`, label: "Fertigteile zum Festpreis" },
];

export default function FactsBar() {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-y border-neutral-800 py-7 lg:grid-cols-4 lg:gap-x-0 lg:py-8">
      {FACTS.map((fact, i) => (
        <div key={fact.label} className={`flex flex-col gap-1 ${i > 0 ? "lg:border-l lg:border-neutral-800 lg:pl-8" : ""}`}>
          <dt className="order-2 text-sm text-neutral-400">{fact.label}</dt>
          <dd className="order-1 font-display text-lg font-semibold tracking-tight text-white sm:text-xl">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}

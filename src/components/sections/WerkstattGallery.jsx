// Echte Fotos fertiger Arbeiten: am Handy wischbar, am PC nebeneinander. Klick öffnet die Großansicht.
const ITEMS = [
  { src: "/3D-Druck_Teelicht_Bluete.webp", title: "Teelichthalter Blüte" },
  { src: "/3D-Druck_Adapterstutzen_Waescheschacht_DN200.webp", title: "Adapterstutzen für einen Wäscheschacht, DN200" },
  { src: "/3D-Druck_Teelicht_Sonne.webp", title: "Teelichthalter Sonnenblume in Holz-Optik" },
  { src: "/Stellmotor_Klimaturm_T5.webp", title: "Stellmotor Klimaturm, VW T5.2" },
];

export default function WerkstattGallery({ onPreview }) {
  return (
    <section className="pt-20 sm:pt-24 lg:pt-32">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Aus der Werkstatt</h2>

      <ul className="-mx-4 mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0">
        {ITEMS.map((item) => (
          <li key={item.src} className="w-64 shrink-0 snap-start sm:w-72 lg:w-auto">
            <button type="button" onClick={() => onPreview?.(item.src)} className="block w-full text-left">
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-lg bg-neutral-900 object-cover"
              />
              <span className="mt-3 block text-sm text-neutral-300">{item.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

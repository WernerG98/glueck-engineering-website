import ArrowLink from "../ArrowLink";
import { artworkInfos } from "../../data/artworks";

// Größe und Preis aus den Artwork-Daten; Bildrechte stehen auf der Artwork-Seite
const INFOS = artworkInfos.filter((info) => info.label !== "Bildrechte");

export default function ArtworksTeaserSection({ onRequest, onPreview }) {
  return (
    <section className="mt-20 bg-neutral-900 sm:mt-24 lg:mt-32">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[7fr_5fr]">
        <button
          type="button"
          onClick={() => onPreview?.("/Artwork_Praesentation_Wand.webp")}
          aria-label="Bild vergrößern"
          className="block min-h-0 lg:-ml-[max(0px,calc((100vw-80rem)/2))]"
        >
          <img
            src="/Artwork_Praesentation_Wand.webp"
            alt="Drei gerahmte 3D-Artworks an einer Wand: BMW E46, Motor und VW Bus am See"
            loading="lazy"
            className="aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:min-h-[560px]"
          />
        </button>

        <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:py-20 lg:pl-14">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Dein Foto, zum Anfassen</h2>
          <p className="mt-5 leading-relaxed text-neutral-300">
            Ein 3D-Artwork ist ein echtes Höhenbild. Von Weitem wirkt es wie ein Foto, aus der Nähe siehst und fühlst du die
            Schichten, und im Licht verändert sich das Bild mit dem Blickwinkel.
          </p>

          <dl className="mt-7 divide-y divide-neutral-800 border-y border-neutral-800">
            {INFOS.map((info) => (
              <div key={info.label} className="grid grid-cols-[5rem_1fr] gap-4 py-3">
                <dt className="text-neutral-400">{info.label}</dt>
                <dd className="text-neutral-100">{info.text}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <button
              onClick={() => onRequest("Individuelles 3D-Artwork", "custom")}
              className="rounded-lg bg-accent px-6 py-3 font-medium text-neutral-950 transition-colors hover:bg-accent-light"
            >
              Foto schicken
            </button>
            <ArrowLink to="/artworks">Beispiele ansehen</ArrowLink>
          </div>
        </div>
      </div>
    </section>
  );
}

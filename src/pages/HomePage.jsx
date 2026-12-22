import { useState } from "react";
import PageMeta from "../components/PageMeta";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ContactModal from "../components/ContactModal";
import FloatingContactButton from "../components/FloatingContactButton";
import ImageModal from "../components/ImageModal";
import Reveal from "../components/Reveal";
import HeroGear3D from "../components/HeroGear3D";
import FertigteileTeaserSection from "../components/sections/FertigteileTeaserSection";
import ServiceTeaserSection from "../components/sections/ServiceTeaserSection";
import ArtworksTeaserSection from "../components/sections/ArtworksTeaserSection";
import FactsBar from "../components/sections/FactsBar";
import WerkstattGallery from "../components/sections/WerkstattGallery";
import useContactForm from "../hooks/useContactForm";

// Ablauf in drei Schritten
const STEPS = [
  {
    no: "01",
    title: "Datei rein, Werkstoff raus.",
    text: "STL, STEP oder nur eine Skizze: Ich prüfe die Datei und wähle den Werkstoff passend zu Belastung, Temperatur und Einsatzort.",
  },
  {
    no: "02",
    title: "Schicht für Schicht.",
    text: "Das Bauteil entsteht Lage für Lage, maßhaltig und belastbar. Auch komplexe Geometrien wie diese Pfeilverzahnung.",
  },
  {
    no: "03",
    title: "Fertig zum Einbau.",
    text: "Abgekühlt, nachbearbeitet und geprüft – direkt bereit für den Einsatz.",
    cta: true,
  },
];

function HeroCopy({ onCta }) {
  return (
    <Reveal>
      <div className="flex items-center gap-4">
        <HeroGear3D className="h-16 w-16 shrink-0 sm:h-20 sm:w-20" />
        <span className="eyebrow">Fertigteile · 3D-Druck · Artworks</span>
      </div>

      <h1 className="mt-4 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
        Teile, die funktionieren.
        <br />
        <span className="text-neutral-400">Designs, die auffallen.</span>
      </h1>

      <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300">
        Individuelle Fertigteile, technische 3D-Drucklösungen und mehrschichtige 3D-Artworks aus einer Hand.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
        <button
          onClick={onCta}
          className="rounded-lg bg-accent px-6 py-3 font-medium text-neutral-950 transition hover:bg-accent-light"
        >
          Datei hochladen &amp; Angebot erhalten
        </button>
        <a
          href="#leistungen"
          className="group inline-flex items-center justify-center gap-2 py-2 text-sm font-medium text-neutral-300 transition hover:text-white"
        >
          Zu den Leistungen
          <svg viewBox="0 0 24 24" className="h-4 w-4 transition group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m0 0l-6-6m6 6l6-6" />
          </svg>
        </a>
      </div>
    </Reveal>
  );
}

export default function HomePage() {
  const [selectedImage, setSelectedImage] = useState(null);

  const {
    contactModalOpen,
    requestSubject,
    requestType,
    formData,
    attachment,
    isSending,
    openContactModal,
    closeContactModal,
    handleInputChange,
    handleFileChange,
    submitContactForm,
    formError,
    isSubmitted,
  } = useContactForm();

  const openServiceRequest = () => openContactModal("3D-Druck Dienstleistung", "service");

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <PageMeta description="Individuelle Fertigteile, technische 3D-Drucklösungen und mehrschichtige 3D-Artworks aus einer Hand." />
      <Header onOpenContactModal={openContactModal} />

      {/* Hero mit festem Bild: am großen Bildschirm rechts neben dem Text, am Handy darüber */}
      <section className="relative overflow-hidden lg:h-[calc(100svh-69px)] lg:max-h-[960px] lg:min-h-[620px]">
        <picture>
          <source media="(max-width: 1023px)" srcSet="/start-drucker-hoch.webp" />
          <img
            src="/start-drucker.webp"
            alt="Geschlossener 3D-Drucker mit fertig gedrucktem Pfeilzahnrad"
            fetchpriority="high"
            className="mx-auto block aspect-[1170/1400] max-h-[50svh] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:max-h-none lg:object-[30%_30%]"
          />
        </picture>
        {/* Verlauf, damit der Text lesbar bleibt und das Bild weich in die Seite übergeht */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-neutral-950 via-neutral-950/60 via-35% to-transparent to-60% lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-32 bg-gradient-to-t from-neutral-950 to-transparent lg:block"
        />

        <div className="relative mx-auto -mt-16 max-w-7xl bg-gradient-to-b from-transparent via-neutral-950 via-15% to-neutral-950 px-4 pb-10 pt-8 sm:px-6 lg:mt-0 lg:flex lg:h-full lg:items-center lg:bg-none lg:py-0">
          <div className="max-w-xl lg:max-w-lg xl:max-w-xl">
            <HeroCopy onCta={openServiceRequest} />
          </div>
        </div>
      </section>

      <main id="leistungen" className="relative z-10 mx-auto max-w-7xl scroll-mt-20 px-4 pb-12 sm:px-6 sm:pb-16 md:pb-24">
        <ol className="mb-12 grid gap-4 pt-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.no} className="flex flex-col rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6">
              <span className="font-mono text-sm text-accent">{step.no} / 03</span>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight">{step.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300">{step.text}</p>
              {step.cta && (
                <button
                  onClick={openServiceRequest}
                  className="mt-6 self-start rounded-lg bg-accent px-6 py-3 font-medium text-neutral-950 transition hover:bg-accent-light"
                >
                  Projekt anfragen
                </button>
              )}
            </li>
          ))}
        </ol>
        <FactsBar />
        <ServiceTeaserSection onRequest={openContactModal} onPreview={setSelectedImage} />
        <FertigteileTeaserSection />
        <WerkstattGallery onPreview={setSelectedImage} />
        <ArtworksTeaserSection onRequest={openContactModal} onPreview={setSelectedImage} />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>

      <ImageModal selectedImage={selectedImage} onClose={() => setSelectedImage(null)} />

      <FloatingContactButton onOpen={openContactModal} />

      <ContactModal
        contactModalOpen={contactModalOpen}
        requestSubject={requestSubject}
        requestType={requestType}
        formData={formData}
        handleInputChange={handleInputChange}
        handleFileChange={handleFileChange}
        attachment={attachment}
        closeContactModal={closeContactModal}
        submitContactForm={submitContactForm}
        formError={formError}
        isSubmitted={isSubmitted}
        isSending={isSending}
      />
    </div>
  );
}

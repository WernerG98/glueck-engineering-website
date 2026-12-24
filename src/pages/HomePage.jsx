import { useState } from "react";
import PageMeta from "../components/PageMeta";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ArrowLink from "../components/ArrowLink";
import ContactModal from "../components/ContactModal";
import FloatingContactButton from "../components/FloatingContactButton";
import ImageModal from "../components/ImageModal";
import FertigteileTeaserSection from "../components/sections/FertigteileTeaserSection";
import LeistungenSection from "../components/sections/LeistungenSection";
import AblaufSection from "../components/sections/AblaufSection";
import ArtworksTeaserSection from "../components/sections/ArtworksTeaserSection";
import FactsBar from "../components/sections/FactsBar";
import WerkstattGallery from "../components/sections/WerkstattGallery";
import useContactForm from "../hooks/useContactForm";

const CONTACT_EMAIL = "info@glueckengineering.com";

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
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Teile, die funktionieren. <span className="text-neutral-400">Designs, die auffallen.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-neutral-300">
              3D-Druck nach deiner Datei, Ersatzteile für VW Bus und Motorrad, Fotos als 3D-Artwork. Gefertigt in Niederbayern.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <button
                onClick={openServiceRequest}
                className="rounded-lg bg-accent px-6 py-3.5 font-medium text-neutral-950 transition-colors hover:bg-accent-light"
              >
                Datei hochladen &amp; Angebot erhalten
              </button>
              <ArrowLink to="/fertigteile">Fertigteile ansehen</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <main>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <FactsBar />
          <LeistungenSection />
          <FertigteileTeaserSection />
        </div>

        <ArtworksTeaserSection onRequest={openContactModal} onPreview={setSelectedImage} />

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <AblaufSection />
          <WerkstattGallery onPreview={setSelectedImage} />

          <section className="pt-20 sm:pt-24 lg:pt-32">
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Eine Skizze reicht <span className="text-neutral-400">für den Anfang.</span>
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <button
                onClick={openServiceRequest}
                className="rounded-lg bg-accent px-6 py-3.5 font-medium text-neutral-950 transition-colors hover:bg-accent-light"
              >
                Projekt anfragen
              </button>
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-neutral-300 transition-colors hover:text-white">
                {CONTACT_EMAIL}
              </a>
            </div>
          </section>
        </div>
      </main>

      <Footer />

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

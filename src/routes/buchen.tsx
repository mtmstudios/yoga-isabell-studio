import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { CTA } from "@/components/cta";
import { ExternalLink } from "lucide-react";
import { FyddrCalendar, FYDDR_CALENDAR_URL } from "@/components/fyddr-calendar";



export const Route = createFileRoute("/buchen")({
  head: () => ({
    meta: [
      { title: "Buchen — Yoga mit Isabell" },
      {
        name: "description",
        content:
          "Buche Deine Yoga-Stunde, Probestunde oder Karte direkt online über FYDDR.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Buchen — Yoga mit Isabell" },
      {
        property: "og:description",
        content: "Direkt online buchen über FYDDR.",
      },
      { property: "og:url", content: "/buchen" }
    ],
    links: [{ rel: "canonical", href: "/buchen" }],
  }),
  component: BuchenPage,
});

function BuchenPage() {

  return (
    <>
      <PageHeader
        eyebrow="Buchung"
        title={<>Buche Deinen <em>Platz</em>.</>}
        lead="Probestunde, Einzelstunde oder Karte — alles bequem online über FYDDR."
      />

      <Section bg="bone">
        <Reveal className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[0.95rem] text-taupe">
            Das Buchungsfenster wird sicher von FYDDR geladen.
          </p>
          <CTA asChild variant="ghost" size="sm">
            <a href={FYDDR_CALENDAR_URL} target="_blank" rel="noreferrer">
              In neuem Tab öffnen
              <ExternalLink size={14} strokeWidth={1.4} />
            </a>
          </CTA>
        </Reveal>

        <Reveal delay={0.1}>
          <FyddrCalendar />
        </Reveal>
      </Section>
    </>
  );
}

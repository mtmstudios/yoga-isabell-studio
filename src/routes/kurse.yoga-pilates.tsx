import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Photo } from "@/components/photo";
import { Faq } from "@/components/faq";
import { CTA } from "@/components/cta";
import { JsonLd } from "@/components/json-ld";
import { courseSchema } from "@/lib/site";
import yogaPilates from "@/assets/yoga-pilates.jpeg.asset.json";

const FAQ = [
  {
    q: "Was erwartet mich bei Yoga & Pilates?",
    a: "Eine Stunde, die die kräftigenden Elemente des Pilates mit den dehnenden, entspannenden Übungen des Yoga verbindet – für eine starke Mitte und einen geschmeidigen Körper.",
  },
  {
    q: "Wann findet der Kurs statt?",
    a: "Jeden 1. Montag im Monat von 19:00 bis 20:15 Uhr.",
  },
  {
    q: "Wo findet der Kurs statt?",
    a: "Im Studio von Yoga mit Isabell im Bürger- und Siedlerhaus, Zuckerbergstraße 99, Stuttgart-Steinhaldenfeld.",
  },
];

export const Route = createFileRoute("/kurse/yoga-pilates")({
  head: () => ({
    meta: [
      { title: "Yoga & Pilates in Stuttgart — Yoga mit Isabell" },
      {
        name: "description",
        content:
          "Kraft trifft Dehnung: Pilates und Yoga in einer Stunde – jeden 1. Montag im Monat, 19:00–20:15 Uhr in Stuttgart-Steinhaldenfeld.",
      },
      { property: "og:title", content: "Yoga & Pilates" },
      {
        property: "og:description",
        content: "Jeden 1. Montag im Monat, 19:00–20:15 Uhr.",
      },
      { property: "og:url", content: "/kurse/yoga-pilates" },
    ],
    links: [{ rel: "canonical", href: "/kurse/yoga-pilates" }],
  }),
  component: YogaPilatesPage,
});

function YogaPilatesPage() {
  return (
    <>
      <JsonLd
        data={courseSchema({
          name: "Yoga & Pilates",
          description:
            "Kurs, der die kräftigenden Elemente des Pilates mit den dehnenden, entspannenden Übungen des Yoga verbindet.",
          path: "/kurse/yoga-pilates",
          about: ["Yoga", "Pilates", "Kräftigung", "Dehnung"],
        })}
      />
      <PageHeader
        eyebrow="Jeden 1. Montag im Monat"
        title={<>Yoga &amp; <em>Pilates</em>.</>}
        lead="Kraft und Weite in einer Stunde."
      />

      <Section bg="bone">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-20">
          <Reveal className="relative mx-auto w-full max-w-[36rem]">
            <div className="radius-organic overflow-hidden">
              <Photo
                src={yogaPilates.url}
                alt="Isabell im seitlichen Unterarmstütz auf der Yogamatte"
                aspect="aspect-[4/3]"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-[1.1rem] leading-[1.75] text-taupe">
                In diesem Kurs verbinden sich zwei Welten: die kräftigenden
                Elemente des Pilates und die dehnenden, entspannenden Übungen
                des Yoga. Du stärkst Deine Mitte, richtest Dich auf und
                spürst, wie Kraft und Beweglichkeit Hand in Hand gehen.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[1.1rem] leading-[1.75] text-taupe">
                Fließende Bewegungen, bewusster Atem und wohltuende Dehnungen
                schaffen eine Balance aus Anspannung und Loslassen – damit Du
                gestärkt und zugleich entspannt in die neue Woche startest.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section bg="bone">
        <Reveal>
          <div className="mx-auto max-w-[34rem] rounded-md border border-ink/10 bg-sand/60 p-7">
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-clay">
              Termin
            </p>
            <p className="mt-3 font-display text-[1.45rem] leading-[1.2] text-ink">
              Jeden 1. Montag im Monat · 19:00 – 20:15 Uhr
            </p>
            <div className="mt-6">
              <CTA asChild variant="primary">
                <Link to="/buchen">Jetzt buchen</Link>
              </CTA>
            </div>
          </div>
        </Reveal>
      </Section>

      <Faq items={FAQ} bg="sand" />
    </>
  );
}

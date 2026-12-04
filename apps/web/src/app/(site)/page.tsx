import Link from "next/link";
import Image from "next/image";
import { BookButton } from "@/components/chrome";
import { Greeting } from "@/components/greeting";
import { OceanText } from "@/components/ocean-text";
import { PatternHem } from "@/components/patterns";
import { ServiceList } from "@/components/service-list";
import { site } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Island Vibez. Clean Cuts.",
  description:
    "Island-style barbershop in Albany, OR. Haircuts, skin fades, beard trims, and keiki kutz. Book online or call us.",
  openGraph: {
    title: "Island Vibez. Clean Cuts. | Ohana Barbershop",
    description:
      "Island-style barbershop in Albany, OR. Haircuts, skin fades, beard trims, and keiki kutz. Book online or call us.",
    images: [{ url: "/art/beach-islet.webp", width: 1024, height: 768, alt: "A tree-lined beach facing a green islet across calm water" }],
  },
};

export default function Home() {
  return (
    <>
      <section className="shop-hero">
        <figure className="shop-hero-scene">
          <picture className="shop-hero-image">
            <source media="(max-width: 640px)" srcSet="/art/beach-islet-mobile.webp" />
            <Image src="/art/beach-islet.webp" alt="Overhanging branches frame a sandy beach and a green islet across calm blue water." width={1024} height={768} loading="eager" fetchPriority="high" />
          </picture>
          <figcaption className="shop-coast-caption">
            <span>A little piece of home.</span>
            Spencer grew up in Hauʻula, on Oʻahu’s North Shore.
          </figcaption>
        </figure>
        <div aria-hidden="true" className="shop-hero-band"><span /></div>
        <div className="shop-hero-inner mx-auto max-w-6xl px-5">
          <div className="shop-hero-copy">
            <Greeting />
            <h1 className="shop-headline">
              <OceanText>Island Vibez.</OceanText>
              <span className="shop-signature gold-lettering">Clean Cuts.</span>
            </h1>
            <p className="shop-hero-description">Traditional barbering in Albany, Oregon.<br />Everyone&apos;s ohana.</p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <BookButton />
              <Link href="/services" className="shop-text-link">
                Services &amp; prices <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <PatternHem motif="wave" />

      <div className="lit-slate">
        <section className="mx-auto max-w-6xl px-5 pt-12 md:pt-16">
          <div className="shop-menu-heading">
            <h2 className="gold-lettering font-display text-5xl tracking-wide md:text-6xl">The service menu</h2>
          </div>
          <ServiceList />
        </section>

        <section className="shop-welcome mx-auto mt-16 max-w-6xl px-5 md:mt-20">
          <div className="shop-welcome-inner">
            <Image src="/art/ohana-mark.webp" alt="Ohana Barbershop" width={230} height={230} className="shop-welcome-logo" />
            <div>
              <h2 className="font-display text-5xl tracking-wide">Come Relax. <span className="gold-lettering">Hang Loose.</span></h2>
              <dl className="shop-perks">
                {[
                  ["Hot Towel", "Every beard trim."],
                  ["Keiki Friendly", "Kids 10 & under."],
                  ["Book Online", "Your chair. Your time."],
                ].map(([t, d]) => (
                  <div key={t}>
                    <dt className="font-display text-2xl tracking-wide">{t}</dt>
                    <dd className="text-sand text-sm">{d}</dd>
                  </div>
                ))}
              </dl>
              <div className="flex flex-wrap items-center gap-6">
                <BookButton />
                <a href={site.instagram} target="_blank" rel="noreferrer" className="shop-text-link">@ohana_barber541 <span aria-hidden="true">↗</span></a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

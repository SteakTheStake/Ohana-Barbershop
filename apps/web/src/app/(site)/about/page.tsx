import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { BookButton } from "@/components/chrome";
import { SectionTitle } from "@/components/patterns";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Spencer, owner of Ohana Barbershop in Albany, OR. Locally owned, island vibes, and traditional barbering for the whole ohana.",
  openGraph: {
    title: "About | Ohana Barbershop",
    description:
      "Meet Spencer, owner of Ohana Barbershop in Albany, OR. Locally owned, island vibes, and traditional barbering for the whole ohana.",
    images: ["/large-logo.png"],
  },
};

const familyPortrait = "/art/spencer-family.jpg";

export default function About() {
  const hasPortrait = existsSync(path.join(process.cwd(), "public", familyPortrait));
  return (
    <section className="mx-auto max-w-6xl px-5 pt-12 md:pt-16">
      <SectionTitle as="h1" kicker="Your Barber" title="Meet Spencer" />
      <div className="shop-family-story">
        <figure className="shop-family-frame">
          <div className="shop-family-image">
            <Image
              src={hasPortrait ? familyPortrait : "/art/coastal-harbor.webp"}
              alt={hasPortrait ? "Spencer with his family" : "An aerial view of boats in a small harbor, with beaches and mountains beyond."}
              fill
              className={hasPortrait ? "shop-family-portrait" : "shop-family-coast"}
            />
          </div>
          <figcaption>{hasPortrait ? "Spencer and his family" : "The coastline from above"}</figcaption>
        </figure>
        <div className="shop-family-copy">
          <h2 className="font-display text-4xl tracking-wide">From Hauʻula to Albany</h2>
          <p>
            Spencer was born and raised in Hauʻula, on Oʻahu’s North Shore.
            After moving to the mainland, he settled in Albany, Oregon, where he and his wife,
            Annie, are raising their three children, Kiaʻi, Edwina, and Makaia.
          </p>
          <p>
            At Ohana Barbershop, Spencer cuts hair for the whole family. There’s a seat for
            the keiki getting a haircut and for the regular coming in for a hot towel and a beard trim.
          </p>
          <BookButton className="mt-6" />
        </div>
      </div>
    </section>
  );
}

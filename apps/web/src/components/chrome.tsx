import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { PatternHem } from "@/components/patterns";

const nav = [
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
  { href: "/account", label: "My Ohana" },
];

export function BookButton({ href = "/book", className = "" }: { href?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`shop-book inline-flex items-center justify-center ${className}`}
    >
      Book Now
    </Link>
  );
}

export function Header() {
  return (
    <header className="shop-header sticky top-0 z-40">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4 px-5 py-2.5">
          <Link href="/" className="flex items-center gap-3" aria-label={site.name}>
            <Image src="/art/ohana-mark.webp" alt="" width={54} height={54} className="h-12 w-12 object-contain" priority />
            <span className="shop-wordmark">Ohana<small>Barbershop</small></span>
          </Link>
          <nav aria-label="Main menu" className="hidden items-center gap-5 lg:gap-8 md:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="shop-nav-link">
                {n.label}
              </Link>
            ))}
          </nav>
          <BookButton className="shop-book-small" />
        </div>
        <nav aria-label="Main menu" className="border-lava flex justify-evenly border-t md:hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="shop-nav-link">
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="shop-footer relative mt-20">
      <PatternHem motif="diamond" />
      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <p className="shop-mahalo gold-lettering" lang="haw">Mahalo</p>
          <p className="text-bone text-sm italic" lang="haw">A hui hou kākou</p>
          <p className="text-sand mt-1 text-xs">Until we meet again. Same chair, next cut.</p>
        </div>
        <div className="flex items-center justify-center">
          <div className="space-y-1 text-center text-sm">
            <p className="font-display mb-2 text-2xl tracking-widest">{site.name}</p>
            <a href={site.phoneHref} className="hover:text-reef block py-1.5 -my-1.5">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="hover:text-reef block py-1.5 -my-1.5">{site.email}</a>
            {site.address && <p>{site.address}</p>}
          </div>
        </div>
        <div className="flex gap-6 text-sm tracking-[0.2em] uppercase md:justify-end">
          <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-reef py-1.5 -my-1.5">Instagram</a>
          <a href={site.facebook} target="_blank" rel="noreferrer" className="hover:text-reef py-1.5 -my-1.5">Facebook</a>
        </div>
      </div>
      <p className="text-sand relative z-10 pb-6 text-center text-xs">© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}

export function MobileBookBar() {
  return (
    <div className="bg-ink/95 border-lava fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t p-3 md:hidden">
      <a
        href={site.phoneHref}
        className="shop-secondary flex items-center justify-center"
      >
        Call
      </a>
      <BookButton />
    </div>
  );
}

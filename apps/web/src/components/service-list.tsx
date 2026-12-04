import Link from "next/link";
import type { ReactNode } from "react";
import { getCMS } from "@/lib/cms";

const serviceMarks: Record<string, ReactNode> = {
  haircut: <><circle cx="10" cy="29" r="5" /><circle cx="29" cy="29" r="5" /><path d="m13 25 16-20c1 7-4 12-8 16m6 4L10 5c-1 7 5 13 10 17" /></>,
  "skin-fade": <><path d="m8 29 5-5 18-16c3-2 5 1 3 3L18 28l-5 5c-3 3-8 0-5-4Z" /><path d="m13 24-6-15c-1-4 2-5 4-2l8 12m-9-5 4-1" /><circle cx="13" cy="28" r="1" /></>,
  buzz: <g transform="rotate(32 20 20)"><path d="M13 15h14l-2 17c-1 5-9 5-10 0Zm-1-8h16v8H12zM15 6v4m3-4v4m4-4v4m3-4v4m-7 13h4" /></g>,
  keiki: <><path d="M8 20c-5-3-5 6 0 6 2 7 7 10 12 10s10-3 12-10c5 0 5-9 0-6C33 2 8 2 8 20Z" /><path d="M9 18c5 0 8-4 10-7 2 5 7 8 13 8M17 28q3 3 6 0" /><path d="M15 22h.5m9 0h.5" /></>,
  beard: <><path d="M7 10c2 8 5 10 8 9l5-3 5 3c4 1 7-3 8-9 2 11-1 21-13 26C9 32 5 22 7 10Z" /><path d="M14 24c2-4 5-3 6-1 2-2 5-3 7 1m-10 5 3 3 3-3" /></>,
};

export async function ServiceList() {
  const payload = await getCMS();
  const { docs: services } = await payload.find({
    collection: "services", where: { active: { equals: true } }, sort: "sortOrder", pagination: false,
  });
  return (
    <ul className="shop-menu">
      {services.map((s) => (
        <li key={s.slug}>
          <Link
            href={`/book?service=${s.slug}`}
            className="service-card"
          >
            <span className="service-mark" aria-hidden="true">
              {Object.hasOwn(serviceMarks, s.slug) ? (
                <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{serviceMarks[s.slug]}</svg>
              ) : <span className="flower-stamp" />}
            </span>
            <div className="service-details">
              <p className="font-display text-3xl tracking-wide">{s.name}</p>
              <p className="text-sand text-sm">{s.description}</p>
            </div>
            <span className="service-meta">
              <span className="gold-lettering font-display text-3xl">${(s.priceCents / 100).toFixed(s.priceCents % 100 ? 2 : 0)}</span>
              <span className="text-sand text-xs">{s.durationMinutes} min</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

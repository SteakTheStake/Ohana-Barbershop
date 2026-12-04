import type { Metadata, Viewport } from "next";
import "../globals.css";
import "./owner.css";

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#101214" };
export const metadata: Metadata = { title: "My Shop | Ohana Barbershop", robots: { index: false, follow: false } };
export default function OwnerLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body className="studio-body" suppressHydrationWarning>{children}</body></html>;
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import NavHeader from "@/components/ui/nav-header";

const PHONE_DISPLAY = "02921 - 9 69 57 97";
const PHONE_HREF = "tel:+4929219695797";

function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  // Sticky-Header bekommt beim Scrollen einen festeren Hintergrund + Akzentrand.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-md transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#ff5a16]/25 bg-[#040303]/90"
          : "border-b border-transparent bg-gradient-to-b from-black/85 to-black/40"
      }`}
    >
      <div className="mx-auto flex min-h-[84px] w-full max-w-7xl items-center gap-3 px-4 md:min-h-[104px] md:gap-4 md:px-8">
        {/* Logo */}
        <Link
          href="#startseite"
          aria-label="is(h)ot Soest Startseite"
          className="shrink-0"
        >
          <Image
            src="/assets/logo-clean.png"
            alt="is(h)ot Soest Logo"
            width={160}
            height={98}
            priority
            className="h-auto w-20 drop-shadow-[0_0_20px_rgba(255,90,22,0.3)] md:w-32"
          />
        </Link>

        {/* Schwebende Pill-Navigation - immer sichtbar, scrollt auf kleinen Screens */}
        <div className="min-w-0 flex-1">
          <NavHeader />
        </div>

        {/* Telefon-CTA: voll auf Desktop, Icon-Pill auf Mobile */}
        <a
          href={PHONE_HREF}
          aria-label={`Telefonisch bestellen unter ${PHONE_DISPLAY}`}
          className="group inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border-2 border-[#ff5a16] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-gradient-to-br hover:from-[#ff5a16] hover:to-[#ff7a1a] hover:text-[#120601] hover:shadow-[0_0_26px_rgba(255,90,22,0.45)] h-11 w-11 md:h-auto md:w-auto md:px-5 md:py-2.5"
        >
          <Phone className="h-4 w-4" strokeWidth={2.4} />
          <span className="hidden text-sm font-black uppercase md:inline">
            {PHONE_DISPLAY}
          </span>
        </a>
      </div>
    </header>
  );
}

export default SiteHeader;
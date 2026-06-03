import SiteHeader from "@/components/ui/site-header";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030303] text-white">
      <SiteHeader />

      <section
        id="startseite"
        className="relative flex min-h-[calc(100vh-104px)] flex-col items-center justify-center px-6 py-16"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,90,22,0.22),transparent_34rem)]" />
        <div className="relative z-10 max-w-3xl text-center">
          <p className="font-display text-4xl text-[#ff5a16] drop-shadow-[0_0_18px_rgba(255,90,22,0.3)] md:text-6xl">
            Neues Navigationsdesign
          </p>
          <p className="mt-5 text-base text-zinc-300 md:text-lg">
            Sticky-Header mit Logo, schwebender Pill-Navigation, Telefon-CTA und
            animiertem Mobile-Menü &ndash; als React-Komponente mit TypeScript,
            Tailwind CSS und Framer Motion.
          </p>
        </div>
      </section>

      {/* Platzhalter-Sektionen, damit das Sticky- & Scroll-Verhalten sichtbar ist */}
      {[
        { id: "speisekarte", label: "Speisekarte" },
        { id: "angebote", label: "Angebote" },
        { id: "ueber-uns", label: "Über uns" },
        { id: "kontakt", label: "Kontakt" },
      ].map((s) => (
        <section
          key={s.id}
          id={s.id}
          className="flex min-h-screen items-center justify-center border-t border-white/5 px-6"
        >
          <h2 className="font-display text-3xl text-white/80 md:text-5xl">
            {s.label}
          </h2>
        </section>
      ))}
    </main>
  );
}
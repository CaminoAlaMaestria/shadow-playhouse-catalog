import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { APPS, FILTERS, PUBLISHER_URL, getApp, type Filter } from "@/lib/apps";
import { PageShell, Phone, PlayButton } from "@/components/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shadow Codes — Estudio de apps y videojuegos Android" },
      { name: "description", content: "Shadow Codes: estudio independiente de desarrollo de aplicaciones y videojuegos móviles para Android. Descubre nuestras apps en Google Play." },
      { property: "og:title", content: "Shadow Codes — Apps y videojuegos Android" },
      { property: "og:description", content: "Estudio independiente de apps y juegos móviles. Catálogo, próximos lanzamientos y soporte." },
    ],
  }),
  component: Index,
});

function Index() {
  const [filter, setFilter] = useState<Filter>("Utilidades");
  const published = APPS.filter((a) => a.status === "published" && (filter === "Todas" || a.group === filter));
  const soon = APPS.filter((a) => a.status === "soon");
  const discontinued = APPS.filter((a) => a.status === "discontinued");
  return (
    <PageShell>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-hero" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-accent"><Sparkles className="h-3.5 w-3.5" /> Estudio indie · Android</span>
            <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
              Creamos apps y videojuegos <span className="text-gradient">que se sienten bien.</span>
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Shadow Codes es un estudio independiente de desarrollo de aplicaciones y videojuegos móviles para Android: utilidades oficiales, puzzles tácticos y arcades con alma de ajedrez.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#apps" className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 font-semibold text-primary-foreground shadow-glow hover:opacity-90">Ver catálogo en Google Play <ArrowRight className="h-4 w-4" /></a>
              <a href="#proximamente" className="inline-flex items-center rounded-xl border border-border px-5 py-3 hover:border-accent">Próximos lanzamientos</a>
            </div>
          </div>
          <div className="relative mx-auto flex w-full max-w-sm justify-center">
            <Phone src={getApp("knights-leap")!.screenshots[0]!} alt="Knight Rush" className="w-40 -rotate-6 translate-y-6 opacity-80 md:w-44" />
            <Phone src={getApp("ajedrez-alternativo")!.screenshots[0]!} alt="Evolution Chess" className="z-10 -mx-8 w-48 md:w-52" />
            <Phone src={getApp("dama-rush")!.screenshots[1]!} alt="Dama Rush" className="w-40 rotate-6 translate-y-6 opacity-80 md:w-44" />
          </div>
        </div>
      </section>

      <section id="apps" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Publicadas en Google Play</h2>
        <p className="mt-2 text-muted-foreground">Disponibles hoy para descargar.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`rounded-full border px-4 py-1.5 text-sm transition ${filter === f ? "border-accent bg-accent text-accent-foreground" : "border-border text-muted-foreground hover:border-accent"}`}>{f}</button>
          ))}
          <a href={PUBLISHER_URL} target="_blank" rel="noreferrer" className="ml-auto text-sm text-accent hover:underline">Ver todo en Google Play →</a>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {published.map((app) => (
            <article key={app.slug} className="flex flex-col rounded-3xl border border-border bg-card p-6 transition hover:border-accent">
              <div className="flex items-center gap-4">
                <img src={app.icon ?? ""} alt={app.name} loading="lazy" className="h-16 w-16 rounded-2xl" />
                <div>
                  <h3 className="font-display text-lg font-bold leading-tight">{app.name}</h3>
                  <span className="text-xs uppercase tracking-widest text-accent">{app.category}</span>
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm text-muted-foreground">{app.tagline}</p>
              <div className="mt-5 flex items-center justify-between gap-3">
                {app.playUrl && <PlayButton href={app.playUrl} />}
                <Link to="/apps/$slug" params={{ slug: app.slug }} className="text-sm text-accent hover:underline">Detalles →</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="proximamente" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-24">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Próximos lanzamientos</h2>
        <p className="mt-2 text-muted-foreground">En desarrollo. Llegarán pronto a Google Play.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {soon.map((app) => (
            <Link key={app.slug} to="/apps/$slug" params={{ slug: app.slug }} className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition hover:border-accent">
              <span className="absolute right-4 top-4 z-10 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">Próximamente</span>
              {app.cover ? (
                <img src={app.cover} alt={app.name} loading="lazy" className="aspect-[2/1] w-full rounded-2xl object-cover transition group-hover:-translate-y-1" />
              ) : (
                <Phone src={app.screenshots[0]!} alt={app.name} className="mx-auto w-40 transition group-hover:-translate-y-1" />
              )}
              <span className="mt-6 block text-xs uppercase tracking-widest text-accent">{app.category}</span>
              <h3 className="mt-1 font-display text-xl font-bold">{app.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{app.tagline}</p>
            </Link>
          ))}
        </div>
      </section>

      <section id="descatalogadas" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-24">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Descatalogadas</h2>
        <p className="mt-2 text-muted-foreground">Apps retiradas del catálogo activo.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {discontinued.map((app) => (
            <Link key={app.slug} to="/apps/$slug" params={{ slug: app.slug }} className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 opacity-75 transition hover:border-accent hover:opacity-100">
              <span className="absolute right-4 top-4 z-10 rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">Descatalogada</span>
              <img src={app.icon ?? ""} alt={app.name} loading="lazy" className="h-16 w-16 rounded-2xl grayscale" />
              <span className="mt-6 block text-xs uppercase tracking-widest text-accent">{app.category}</span>
              <h3 className="mt-1 font-display text-xl font-bold">{app.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{app.tagline}</p>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

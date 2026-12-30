import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Lock, PlayCircle } from "lucide-react";
import { getApp, CONTACT_EMAIL } from "@/lib/apps";
import { IconPhone, PageShell, Phone, PlayButton } from "@/components/site";

export const Route = createFileRoute("/apps/$slug")({
  loader: ({ params }) => {
    const app = getApp(params.slug);
    if (!app) throw notFound();
    return { slug: app.slug };
  },
  head: ({ loaderData }) => {
    const app = loaderData ? getApp(loaderData.slug) : undefined;
    if (!app) return { meta: [{ title: "App no disponible — Shadow Codes" }, { name: "robots", content: "noindex" }] };
    return {
      meta: [
        { title: `${app.name} — Shadow Codes` },
        { name: "description", content: app.tagline + " " + app.description.slice(0, 100) },
        { property: "og:title", content: `${app.name} — Shadow Codes` },
        { property: "og:description", content: app.tagline },
      ],
    };
  },
  component: AppDetail,
});

function isYouTube(url: string) {
  return /youtube\.com|youtu\.be/.test(url);
}

/** Vídeo guardado como texto base64 (.b64.txt): se descarga al abrir la ficha
 *  y se reproduce como WebM. El resto de URLs van directas al reproductor. */
function VideoPlayer({ src, title, poster }: { src: string | string[]; title: string; poster?: string | undefined }) {
  const parts = Array.isArray(src) ? src : [src];
  const encoded = parts[0]?.endsWith(".b64.txt") ?? false;
  const [url, setUrl] = useState<string | null>(encoded ? null : parts[0] ?? "");
  useEffect(() => {
    if (!encoded) return;
    let objectUrl: string | null = null;
    let cancelled = false;
    Promise.all(parts.map((part) => fetch(part).then((r) => r.text())))
      .then((chunks) => {
        if (cancelled) return;
        const bin = atob(chunks.join("").replace(/\s/g, ""));
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        objectUrl = URL.createObjectURL(new Blob([bytes], { type: parts[0]?.includes(".webm.") ? "video/webm" : "video/mp4" }));
        setUrl(objectUrl);
      })
      .catch(() => { if (!cancelled) setUrl(""); });
    return () => { cancelled = true; if (objectUrl) URL.revokeObjectURL(objectUrl); };
    // parts comes from static app data; join key avoids refetching on rerender.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parts.join("|"), encoded]);
  if (!Array.isArray(src) && isYouTube(src)) return <iframe src={src} title={title} className="h-full w-full" allowFullScreen />;
  if (!url) return <div className="grid h-full place-items-center text-sm text-muted-foreground">{url === "" ? "Vídeo no disponible" : "Cargando vídeo…"}</div>;
  return <video src={url} controls playsInline preload="metadata" {...(poster ? { poster } : {})} className="h-full w-full bg-black object-contain" />;
}

function AppDetail() {
  const app = getApp(Route.useLoaderData().slug)!;
  return (
    <PageShell>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-hero" />
        <div className="relative mx-auto max-w-6xl px-5 py-12">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent"><ArrowLeft className="h-4 w-4" />Volver</Link>
          <div className="mt-8 grid items-center gap-10 md:grid-cols-[1fr_auto]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs uppercase tracking-widest text-accent">{app.category}</span>
                {app.status === "soon" && <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">Próximamente</span>}
                {app.status === "discontinued" && <span className="rounded-full bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">Descatalogada</span>}
              </div>
              <div className="flex items-center gap-4">{app.icon && <img src={app.icon} alt="" className="h-16 w-16 rounded-2xl" />}<h1 className="font-display text-4xl font-bold md:text-5xl">{app.name}</h1></div>
              <p className="text-lg text-muted-foreground">{app.tagline}</p>
              <p className="max-w-2xl text-muted-foreground">{app.description}</p>
              <div className="flex flex-wrap items-center gap-3">
                {app.status === "discontinued" ? (
                  <p className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm text-muted-foreground"><Lock className="h-4 w-4 text-accent" />App descatalogada.</p>
                ) : app.playUrl ? <PlayButton href={app.playUrl} /> : (
                  <p className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm text-muted-foreground"><Lock className="h-4 w-4 text-accent" />En desarrollo — disponible próximamente en Google Play.</p>
                )}
                {app.webUrl && app.status === "published" && (
                  <a href={app.webUrl} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-xl border border-border px-4 py-3 text-sm font-semibold hover:border-accent">Abrir app web</a>
                )}
              </div>
            </div>
            {app.cover ? <img src={app.cover} alt={app.name} className="w-full rounded-3xl border border-border object-cover shadow-glow" /> : app.screenshots[0] ? <Phone src={app.screenshots[0]} alt={app.name} className="mx-auto w-56" /> : <IconPhone icon={app.icon!} name={app.name} className="mx-auto w-56" />}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-16 px-5 py-16">
        <div>
          <h2 className="font-display text-2xl font-bold">Galería</h2>
          <div className="mt-6 flex gap-6 overflow-x-auto pb-4">
            {app.screenshots.map((s, i) => <Phone key={i} src={s} alt={`${app.name} captura ${i + 1}`} className="w-48 shrink-0" />)}
            {app.screenshots.length === 0 && app.icon && <><IconPhone icon={app.icon} name={app.name} className="w-48 shrink-0" /><p className="self-center text-sm text-muted-foreground">Más capturas en la ficha de Google Play.</p></>}
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold">Tráiler</h2>
          <div className="mt-6 aspect-video overflow-hidden rounded-3xl border border-border bg-card">
            {app.video ? (
              <VideoPlayer src={app.video} title={`Tráiler ${app.name}`} poster={app.cover} />
            ) : (
              <div className="grid h-full place-items-center text-center text-muted-foreground">
                <div><PlayCircle className="mx-auto h-16 w-16 text-accent" /><p className="mt-3">Tráiler próximamente</p></div>
              </div>
            )}
          </div>
        </div>

        {app.walkthrough && (
          <div>
            <h2 className="font-display text-2xl font-bold">Paseo por la app</h2>
            <p className="mt-2 text-sm text-muted-foreground">Recorrido completo explicando cómo funciona todo.</p>
            <div className="mt-6 aspect-video overflow-hidden rounded-3xl border border-border bg-card">
              <VideoPlayer src={app.walkthrough} title={`Paseo por ${app.name}`} poster={app.cover} />
            </div>
          </div>
        )}

        {app.explainer && (
          <div>
            <h2 className="font-display text-2xl font-bold">Vídeo explicando la app</h2>
            <div className="mt-6 aspect-video overflow-hidden rounded-3xl border border-border bg-card">
              <VideoPlayer src={app.explainer} title={`Vídeo explicando ${app.name}`} poster={app.cover} />
            </div>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-border bg-card p-6">
            <h3 className="font-display text-lg font-semibold">Características</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">{app.features.map((f) => <li key={f}>• {f}</li>)}</ul>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <h3 className="font-display text-lg font-semibold">Requisitos mínimos</h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">{app.requirements.map((f) => <li key={f}>• {f}</li>)}</ul>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6">
            <h3 className="font-display text-lg font-semibold">Privacidad y soporte</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/privacidad/$slug" params={{ slug: app.slug }} className="text-accent hover:underline">Política de privacidad de {app.name}</Link></li>
              <li><Link to="/terminos/$slug" params={{ slug: app.slug }} className="text-accent hover:underline">Términos del servicio de {app.name}</Link></li>
              <li><Link to="/soporte" className="text-accent hover:underline">Soporte técnico</Link></li>
              <li className="text-muted-foreground">{CONTACT_EMAIL}</li>
            </ul>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

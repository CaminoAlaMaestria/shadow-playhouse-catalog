import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { getApp, CONTACT_EMAIL } from "@/lib/apps";
import { getPrivacy } from "@/lib/privacy";
import { LegalPage } from "@/components/site";

export const Route = createFileRoute("/privacidad_/$slug")({
  loader: ({ params }) => {
    const app = getApp(params.slug);
    if (!app) throw notFound();
    return { slug: app.slug };
  },
  head: ({ loaderData }) => {
    const app = loaderData ? getApp(loaderData.slug) : undefined;
    if (!app) return { meta: [{ title: "Política no disponible — Shadow Codes" }, { name: "robots", content: "noindex" }] };
    const t = `Política de privacidad de ${app.name} — Shadow Codes`;
    const d = `Política de privacidad de la app ${app.name}, publicada por Shadow Codes en Google Play.`;
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] };
  },
  component: AppPrivacy,
});

function AppPrivacy() {
  const app = getApp(Route.useLoaderData().slug)!;
  const blocks = getPrivacy(app.slug, app.name);
  return (
    <LegalPage title={`Política de privacidad — ${app.name}`}>
      <p><Link to="/apps/$slug" params={{ slug: app.slug }} className="inline-flex items-center gap-1"><ArrowLeft className="h-4 w-4" />Ver ficha de {app.name}</Link></p>
      {blocks.map(([k, t], i) => (k === "h" ? <h2 key={i}>{t}</h2> : k === "li" ? <p key={i}>• {t}</p> : <p key={i}>{t}</p>))}
      <h2>Desarrollador</h2>
      <p>Shadow Codes — contacto: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </LegalPage>
  );
}

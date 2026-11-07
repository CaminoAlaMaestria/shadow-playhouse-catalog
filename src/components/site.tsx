import { Link } from "@tanstack/react-router";
import { Instagram, Mail } from "lucide-react";
import emblem from "@/assets/emblem.png.asset.json";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/apps";
import type { ReactNode } from "react";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-foreground">
        <img src={emblem.url} alt="Shadow Codes" className="h-10 w-10 object-contain" />
      </span>
      <span className="leading-tight">
        <span className="block font-display text-lg font-bold tracking-wide">
          SHADOW <span className="text-accent">CODES</span>
        </span>
        <span className="block text-[10px] tracking-[0.2em] text-muted-foreground">
          APP CREATION | DEVELOPMENT
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="flex items-center gap-2">
          <a href={`mailto:${CONTACT_EMAIL}`} className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-foreground sm:flex">
            <Mail className="h-4 w-4" /> {CONTACT_EMAIL}
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label={`Instagram ${INSTAGRAM_HANDLE}`} className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm hover:border-accent hover:text-accent">
            <Instagram className="h-4 w-4" /> <span className="hidden md:inline">{INSTAGRAM_HANDLE}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground">Estudio independiente de apps y videojuegos para Android.</p>
        </div>
        <div>
          <h3 className="mb-3 font-display font-semibold">Legal</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/privacidad" className="hover:text-accent">Política de privacidad</Link></li>
            <li><Link to="/terminos" className="hover:text-accent">Términos de uso</Link></li>
            <li><Link to="/soporte" className="hover:text-accent">Soporte técnico / Contacto</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-display font-semibold">Síguenos</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-accent"><Instagram className="h-4 w-4" />{INSTAGRAM_HANDLE}</a></li>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-2 hover:text-accent"><Mail className="h-4 w-4" />{CONTACT_EMAIL}</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Shadow Codes. Todos los derechos reservados.
      </p>
    </footer>
  );
}

export function Phone({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative rounded-[2.2rem] border-[6px] border-secondary bg-secondary p-1 shadow-glow ${className}`}>
      <div className="absolute left-1/2 top-2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-background" />
      <img src={src} alt={alt} width={576} height={1152} loading="lazy" className="aspect-[1/2] w-full rounded-[1.7rem] object-cover" />
    </div>
  );
}

export function PlayButton({ href }: { href: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-xl border border-border bg-foreground px-5 py-2.5 text-background transition hover:opacity-90">
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden><path fill="currentColor" d="M3.6 1.8 13.5 12l-9.9 10.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Zm11 11.3 2.6 2.7-11.5 6.6 8.9-9.3Zm3.9-3.8 2.9 1.7c.8.5.8 1.6 0 2l-2.9 1.7-2.9-3 2.9-2.4ZM5.7 1.6l11.5 6.6-2.6 2.7-8.9-9.3Z"/></svg>
      <span className="text-left leading-tight"><span className="block text-[10px] uppercase">Ver en</span><span className="block font-display font-semibold">Google Play</span></span>
    </a>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl space-y-4 px-5 py-16 text-muted-foreground [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_a]:text-accent">
        <h1 className="font-display text-4xl font-bold text-foreground">{title}</h1>
        {children}
      </article>
    </PageShell>
  );
}

export function IconPhone({ icon, name, className = "" }: { icon: string; name: string; className?: string }) {
  return (
    <div className={`relative rounded-[2.2rem] border-[6px] border-secondary bg-secondary p-1 shadow-glow ${className}`}>
      <div className="grid aspect-[1/2] w-full place-items-center rounded-[1.7rem] bg-hero bg-background">
        <div className="text-center">
          <img src={icon} alt={name} loading="lazy" className="mx-auto w-1/2 min-w-16 rounded-2xl shadow-glow" />
          <p className="mt-4 px-3 font-display text-sm font-semibold">{name}</p>
        </div>
      </div>
    </div>
  );
}

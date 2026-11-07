import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site";
import { CONTACT_EMAIL } from "@/lib/apps";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos de uso — Shadow Codes" },
      { name: "description", content: "Términos y condiciones de uso de las aplicaciones de Shadow Codes." },
      { property: "og:title", content: "Términos de uso — Shadow Codes" },
      { property: "og:description", content: "Condiciones de uso de las apps y juegos de Shadow Codes." },
    ],
  }),
  component: () => (
    <LegalPage title="Términos de uso">
      <p>Al descargar o usar cualquier aplicación de Shadow Codes aceptas estos términos.</p>
      <h2>Licencia</h2>
      <p>Se concede una licencia personal, no exclusiva e intransferible para usar las aplicaciones en tus dispositivos. Queda prohibida su copia, redistribución o ingeniería inversa.</p>
      <h2>Propiedad intelectual</h2>
      <p>Todo el contenido, código, gráficos y marcas son propiedad de Shadow Codes.</p>
      <h2>Compras</h2>
      <p>Las compras se gestionan a través de Google Play y se rigen por sus políticas de reembolso.</p>
      <h2>Responsabilidad</h2>
      <p>Las aplicaciones se ofrecen "tal cual". Shadow Codes no se responsabiliza de daños derivados de su uso indebido.</p>
      <h2>Contacto</h2>
      <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </LegalPage>
  ),
});

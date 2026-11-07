import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/apps";

export const Route = createFileRoute("/soporte")({
  head: () => ({
    meta: [
      { title: "Soporte técnico y contacto — Shadow Codes" },
      { name: "description", content: "Soporte técnico y contacto para las apps y juegos de Shadow Codes." },
      { property: "og:title", content: "Soporte técnico — Shadow Codes" },
      { property: "og:description", content: "¿Necesitas ayuda con una app de Shadow Codes? Escríbenos." },
    ],
  }),
  component: () => (
    <LegalPage title="Soporte técnico / Contacto">
      <p>¿Tienes un problema, sugerencia o duda sobre alguna de nuestras apps? Estaremos encantados de ayudarte.</p>
      <h2>Correo electrónico</h2>
      <p><a href={`mailto:${CONTACT_EMAIL}?subject=Soporte%20Shadow%20Codes`}>{CONTACT_EMAIL}</a> — respondemos normalmente en 48–72 horas.</p>
      <h2>Instagram</h2>
      <p><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">{INSTAGRAM_HANDLE}</a></p>
      <h2>Para agilizar tu consulta</h2>
      <p>Indica el nombre de la app, el modelo de tu dispositivo, la versión de Android y una descripción del problema.</p>
    </LegalPage>
  ),
});

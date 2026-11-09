import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage } from "@/components/site";
import { APPS, CONTACT_EMAIL } from "@/lib/apps";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad — Shadow Codes" },
      { name: "description", content: "Política de privacidad de las aplicaciones y juegos de Shadow Codes en Google Play." },
      { property: "og:title", content: "Política de privacidad — Shadow Codes" },
      { property: "og:description", content: "Cómo tratamos los datos en las apps de Shadow Codes." },
    ],
  }),
  component: () => (
    <LegalPage title="Política de privacidad">
      <p>Esta política se aplica a todas las aplicaciones y videojuegos publicados por Shadow Codes en Google Play.</p>
      <h2>Datos que recopilamos</h2>
      <p>Nuestras apps no solicitan datos personales identificativos. Algunas pueden usar servicios de terceros (por ejemplo, Google Play Services) que recopilan datos técnicos anónimos como el modelo del dispositivo o informes de errores.</p>
      <h2>Uso de los datos</h2>
      <p>Los datos técnicos se utilizan únicamente para mejorar la estabilidad y el funcionamiento de las aplicaciones. No vendemos ni cedemos datos a terceros.</p>
      <h2>Menores</h2>
      <p>No recopilamos conscientemente información personal de menores de 13 años.</p>
      <h2>Política de cada aplicación</h2>
      <ul>{APPS.map((a) => <li key={a.slug}><Link to="/privacidad/$slug" params={{ slug: a.slug }}>{a.name}</Link></li>)}</ul>
      <h2>Contacto</h2>
      <p>Para cualquier consulta o solicitud de eliminación de datos: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </LegalPage>
  ),
});

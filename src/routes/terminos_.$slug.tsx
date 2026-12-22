import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Fragment } from "react";
import { ArrowLeft } from "lucide-react";
import { getApp, CONTACT_EMAIL } from "@/lib/apps";
import { LegalPage } from "@/components/site";

/** Apps con términos propios. Las demás siguen con la plantilla general. */
const OWN_TERMS: Record<string, { updated: string; intro: string; sections: [string, string][] }> = {
  "dama-rush": {
    updated: "22 de diciembre de 2026",
    intro: "Estos términos regulan el uso de «Dama Rush» (la «App»), un juego arcade protagonizado por la dama de ajedrez y publicado por Shadow Codes. Al instalar o usar la App aceptas estos términos.",
    sections: [
      ["Licencia de uso", "Shadow Codes te concede una licencia personal, limitada, no exclusiva e intransferible para usar la App, en Android o en la web, con fines personales y educativos."],
      ["Precio y publicidad", "La App es gratuita, sin compras con dinero real ni publicidad."],
      ["Códigos QR de recompensa", "Cada nivel superado genera un código QR con una mejora para la dama, que puedes usar en Chess Club Manager. Los códigos no tienen valor económico y no pueden venderse ni cambiarse por dinero."],
      ["Usos no permitidos", "No está permitido copiar, redistribuir, vender, descompilar ni aplicar ingeniería inversa a la App, salvo en lo que permita la ley, ni usarla para actividades ilícitas o para alterar su funcionamiento."],
      ["Propiedad intelectual", "El código, el diseño, los gráficos y los textos propios de la App pertenecen a Shadow Codes o a sus licenciantes. Los componentes de terceros conservan sus propias licencias."],
      ["Disponibilidad y responsabilidad", "La App se ofrece «tal cual». Podemos corregirla, cambiarla o retirar funciones, y no garantizamos que funcione sin errores ni interrupciones. Tu progreso se guarda en tu dispositivo y se pierde si borras los datos de la app o la desinstalas. Nada de lo anterior limita los derechos que la ley te reconoce como consumidor."],
    ],
  },
  "dvd-retro-studio": {
    updated: "22 de diciembre de 2026",
    intro: "Estos términos regulan el uso de «DVD Retro Studio» (la «App»), un estudio multimedia publicado por Shadow Codes para crear discos virtuales DVD/VHS, pases de fotos y grabaciones con efectos retro. Al instalar o usar la App aceptas estos términos.",
    sections: [
      ["Licencia de uso", "Shadow Codes te concede una licencia personal, limitada, no exclusiva e intransferible para usar la App, en Android o en el navegador."],
      ["Precio y publicidad", "La app de Google Play es de pago: se paga una sola vez, sin suscripción, compras dentro de la app ni publicidad. El precio es el que muestra Google Play, y las compras y reembolsos se gestionan según sus condiciones."],
      ["Tus archivos y creaciones", "Lo que importes, grabes o crees sigue siendo tuyo, y la App no lo sube a ningún servidor. Puedes compartir los vídeos, reproductores y paquetes que exportes."],
      ["Derechos de autor y grabaciones", "Usa solo vídeos, fotos, música y cintas sobre los que tengas derechos o permiso. Si grabas a otras personas, pídeles antes su consentimiento. Eres responsable del contenido que crees y compartas."],
      ["Copias de seguridad y compatibilidad", "Tus proyectos se guardan en tu dispositivo y se pierden si borras los datos de la app o la desinstalas: exporta una copia de lo que quieras conservar. Algunas funciones, como grabar la pantalla o capturar desde USB, dependen de tu dispositivo y pueden no estar disponibles."],
      ["Usos no permitidos", "No está permitido copiar, redistribuir, vender, descompilar ni aplicar ingeniería inversa a la App, salvo en lo que permita la ley, ni usarla para actividades ilícitas o para alterar su funcionamiento."],
      ["Propiedad intelectual", "El código, el diseño, los menús, los gráficos y los textos propios de la App pertenecen a Shadow Codes o a sus licenciantes. Los componentes de terceros conservan sus propias licencias."],
      ["Disponibilidad y responsabilidad", "La App se ofrece «tal cual». Podemos actualizarla para corregirla o mejorarla, y no garantizamos que funcione sin errores ni interrupciones. Nada de lo anterior limita los derechos que la ley te reconoce como consumidor."],
    ],
  },
  "mochila-digital": {
    updated: "22 de diciembre de 2026",
    intro: "Estos términos regulan el uso de «Mochila Digital» (la «App»), una herramienta publicada por Shadow Codes para tener a mano los enlaces del colegio, instituto o universidad de cada alumno. Al instalar o usar la App aceptas estos términos.",
    sections: [
      ["Licencia de uso", "Shadow Codes te concede una licencia personal, limitada, no exclusiva e intransferible para usar la App, en Android o en el navegador."],
      ["Precio y publicidad", "La App es gratuita, sin compras dentro de la app ni publicidad."],
      ["Datos de alumnos", "La App está pensada para familias y personas autorizadas. Añade solo los datos necesarios y de alumnos para los que tengas autorización. Las fichas se guardan en tu dispositivo y quien tenga acceso a él puede verlas: protégelo y no guardes contraseñas, expedientes, información médica ni otros datos sensibles."],
      ["Webs y enlaces externos", "La App organiza y abre los enlaces que tú añades. Cada web o plataforma pertenece a su titular y tiene sus propias condiciones y política de privacidad. Antes de escribir un usuario o una contraseña, comprueba que la dirección es la correcta."],
      ["Aplicación no oficial", "Mochila Digital no es una app oficial de la Generalitat, de los centros educativos ni de las plataformas enlazadas, ni da acceso a expedientes oficiales."],
      ["Tus fichas y el uso sin conexión", "Tus fichas están disponibles sin conexión, pero las webs externas necesitan internet. Si eliminas una ficha o borras los datos de la app o del navegador, no podemos recuperarla."],
      ["Usos no permitidos", "No está permitido copiar, redistribuir, vender, descompilar ni aplicar ingeniería inversa a la App, salvo en lo que permita la ley, ni usarla para actividades ilícitas, para acceder a cuentas ajenas o para guardar datos de alumnos sin autorización."],
      ["Propiedad intelectual", "El código, el diseño, los gráficos y los textos propios de la App pertenecen a Shadow Codes o a sus licenciantes. Los nombres, iconos y logotipos de los centros y webs enlazadas son de sus titulares."],
      ["Disponibilidad y responsabilidad", "La App se ofrece «tal cual». Podemos actualizarla para corregirla o mejorarla, y no garantizamos que funcione sin errores ni interrupciones ni que las webs enlazadas estén disponibles. Nada de lo anterior limita los derechos que la ley te reconoce como consumidor."],
    ],
  },
  "lector-codigo-barras": {
    updated: "22 de diciembre de 2026",
    intro: "Estos términos regulan el uso de «Lector código de barras» (la «App»), una herramienta independiente publicada por Shadow Codes para escanear y guardar en tu dispositivo los códigos de los bonos de comercio de L'Alcúdia de Crespins. Al instalar o usar la App aceptas estos términos.",
    sections: [
      ["Aplicación no oficial", "La App no es una aplicación oficial: no representa al Ayuntamiento de L'Alcúdia de Crespins, a Caixa Ontinyent ni a ninguna entidad pública, y no cuenta con su patrocinio ni vinculación. Para la información municipal oficial consulta la sede electrónica (acrespins.sede.dival.es)."],
      ["Qué hace la App", "Te ayuda a escanear, organizar y tener a mano tus bonos. No emite bonos, no cobra dinero ni realiza trámites. Los bonos se compran y validan oficialmente en bonocomercioalcudia.com."],
      ["Comercios", "Cada comercio es responsable de introducir los vales en la web oficial y de presentar la factura en la sede electrónica."],
      ["Licencia de uso", "Shadow Codes te concede una licencia personal, limitada, no exclusiva e intransferible para usar la App, en Android o en el navegador, como particular o como comercio."],
      ["Precio y publicidad", "La App es gratuita, sin compras dentro de la app ni publicidad."],
      ["Datos en tu dispositivo", "Los códigos, las fotos y los datos que añadas se guardan en tu dispositivo. Si los borras o desinstalas la App, no podemos recuperarlos. Protege el dispositivo y conserva tus justificantes originales."],
      ["Usos no permitidos", "Usa solo bonos, documentos y datos que sean tuyos o para los que tengas autorización. No está permitido duplicar o falsificar bonos, ni copiar, redistribuir, vender, descompilar o aplicar ingeniería inversa a la App, salvo en lo que permita la ley."],
      ["Disponibilidad y responsabilidad", "La App se ofrece «tal cual». Shadow Codes no se hace responsable de bonos perdidos, duplicados o rechazados, ni de la disponibilidad de las webs externas. Nada de lo anterior limita los derechos que la ley te reconoce como consumidor."],
    ],
  },
};

export const Route = createFileRoute("/terminos_/$slug")({
  loader: ({ params }) => {
    const app = getApp(params.slug);
    if (!app) throw notFound();
    return { slug: app.slug };
  },
  head: ({ loaderData }) => {
    const app = loaderData ? getApp(loaderData.slug) : undefined;
    if (!app) return { meta: [{ title: "Términos no disponibles — Shadow Codes" }, { name: "robots", content: "noindex" }] };
    const t = `Términos del servicio de ${app.name} — Shadow Codes`;
    const d = `Términos y condiciones de uso de la app ${app.name}, publicada por Shadow Codes en Google Play.`;
    return { meta: [{ title: t }, { name: "description", content: d }, { property: "og:title", content: t }, { property: "og:description", content: d }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary" }] };
  },
  component: AppTerms,
});

function AppTerms() {
  const app = getApp(Route.useLoaderData().slug)!;
  const own = OWN_TERMS[app.slug];
  if (own) {
    const n = own.sections.length;
    return (
      <LegalPage title={`Términos del servicio — ${app.name}`}>
        <p><Link to="/apps/$slug" params={{ slug: app.slug }} className="inline-flex items-center gap-1"><ArrowLeft className="h-4 w-4" />Ver ficha de {app.name}</Link></p>
        <p>Última actualización: {own.updated}</p>
        <p>{own.intro}</p>
        {own.sections.map(([title, text], i) => (
          <Fragment key={title}>
            <h2>{`${i + 1}. ${title}`}</h2>
            <p>{text}</p>
          </Fragment>
        ))}
        <h2>{`${n + 1}. Privacidad`}</h2>
        <p>El tratamiento de tus datos se describe en la <Link to="/privacidad/$slug" params={{ slug: app.slug }}>política de privacidad de {app.name}</Link>.</p>
        <h2>{`${n + 2}. Cambios y legislación`}</h2>
        <p>Podemos actualizar estos términos; la versión vigente estará siempre en esta página. Se rigen por la legislación española.</p>
        <h2>{`${n + 3}. Contacto`}</h2>
        <p>Shadow Codes — <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      </LegalPage>
    );
  }
  return (
    <LegalPage title={`Términos del servicio — ${app.name}`}>
      <p><Link to="/apps/$slug" params={{ slug: app.slug }} className="inline-flex items-center gap-1"><ArrowLeft className="h-4 w-4" />Ver ficha de {app.name}</Link></p>
      <p>Estos términos regulan la descarga y el uso de la aplicación «{app.name}» (la «App»), desarrollada y publicada por Shadow Codes en Google Play. Al instalar o usar la App aceptas estos términos.</p>
      <h2>1. Licencia de uso</h2>
      <p>Shadow Codes te concede una licencia personal, limitada, no exclusiva e intransferible para usar {app.name} en tus dispositivos Android con fines privados y no comerciales.</p>
      <h2>2. Usos no permitidos</h2>
      <p>No está permitido copiar, modificar, redistribuir, vender, descompilar o aplicar ingeniería inversa a la App, ni usar trucos, bots o programas que alteren su funcionamiento.</p>
      <h2>3. Propiedad intelectual</h2>
      <p>El código, gráficos, sonidos, personajes, textos y marcas de {app.name} son propiedad de Shadow Codes o de sus licenciantes.</p>
      <h2>4. Compras y contenido digital</h2>
      <p>Las descargas y posibles compras dentro de la App se gestionan a través de Google Play y se rigen por sus condiciones y política de reembolsos. El contenido virtual no tiene valor monetario fuera de la App.</p>
      <h2>5. Actualizaciones y disponibilidad</h2>
      <p>Podemos actualizar, modificar o retirar funciones de la App en cualquier momento para mejorarla o por motivos técnicos o legales.</p>
      <h2>6. Limitación de responsabilidad</h2>
      <p>La App se ofrece «tal cual». En la medida permitida por la ley, Shadow Codes no responde de daños derivados de un uso indebido o de interrupciones del servicio.</p>
      <h2>7. Privacidad</h2>
      <p>El tratamiento de tus datos se describe en la <Link to="/privacidad/$slug" params={{ slug: app.slug }}>política de privacidad de {app.name}</Link>.</p>
      <h2>8. Cambios y legislación</h2>
      <p>Podemos actualizar estos términos; la versión vigente estará siempre en esta página. Se rigen por la legislación española.</p>
      <h2>9. Contacto</h2>
      <p>Shadow Codes — <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </LegalPage>
  );
}


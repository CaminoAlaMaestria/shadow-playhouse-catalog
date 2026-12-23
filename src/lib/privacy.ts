import data from "./privacy-data.json";

export type Block = ["h" | "p" | "li", string];
const trivialChess: Block[] = [
  ["p", "Última actualización: 22 de diciembre de 2026"],
  ["p", "Trivial Chess: Camino a la Maestría (la «App») es un juego de preguntas de ajedrez publicado por Shadow Codes. Esta política explica qué datos se tratan en la App para Android y en su versión web (trivia-chess-quest.lovable.app). La App no muestra publicidad."],
  ["h", "1. Datos del juego en línea"],
  ["li", "El nombre o apodo que escribes en una sala o al guardar una puntuación, con los puntos, el modo de juego, el idioma y el club elegido."],
  ["li", "Los clubes y escuelas que se den de alta: nombre, ciudad y país."],
  ["li", "Un identificador aleatorio guardado en tu dispositivo, para reconocerte en las salas en línea."],
  ["li", "Si aciertas o fallas las preguntas de los packs, para elaborar estadísticas."],
  ["p", "El nombre o apodo, el club y las puntuaciones pueden verlos otros jugadores. No uses tu nombre completo ni escribas datos personales."],
  ["h", "2. Contenido que subes para crear packs"],
  ["p", "Si creas un pack, el texto, el enlace o el archivo que elijas (por ejemplo PDF, imagen, vídeo, EPUB, HTML o PGN) se envía a nuestro servidor y se procesa con un servicio externo de inteligencia artificial para generar las preguntas. Las imágenes de fondo que subas se guardan en el servidor. Los packs publicados pueden verlos y usarlos otros jugadores. No subas datos personales ni contenido sobre el que no tengas derechos."],
  ["h", "3. Cuentas"],
  ["p", "El acceso con correo y contraseña sirve para administrar las preguntas. Si creas una cuenta, guardamos tu correo y la contraseña protegida (no en texto legible)."],
  ["h", "4. Permisos en la app para Android"],
  ["p", "La app para Android incluye el permiso de ubicación. La plataforma con la que está hecha puede recoger tu ubicación (aproximada y precisa) y un identificador del dispositivo, y compartirlos con terceros para análisis y publicidad, aunque ahora no se muestran anuncios. El juego no necesita la ubicación: puedes denegar el permiso. No se muestra a otros jugadores."],
  ["p", "Las imágenes y vídeos que introduzcas en la app se envían a su servidor para ofrecer sus funciones."],
  ["p", "Modo voz (opcional): si lo activas, se usa el micrófono para entender tus respuestas. El reconocimiento lo hace el navegador (en Android, Chrome con el servicio de voz de Google), que puede procesar el audio en sus servidores. No grabamos ni guardamos el audio."],
  ["h", "5. Datos en tu dispositivo"],
  ["p", "El progreso, los trofeos y los ajustes se guardan en tu dispositivo. Se borran al eliminar los datos de la App o desinstalarla."],
  ["h", "6. Proveedores"],
  ["p", "Usamos Supabase para la base de datos y las cuentas, Lovable para alojar la web, un servicio externo de inteligencia artificial y los servidores de la plataforma con la que está hecha la app para Android. Algunos pueden tratar datos fuera de la Unión Europea."],
  ["h", "7. Conservación y borrado"],
  ["p", "Conservamos los datos en línea mientras sean necesarios para el juego. Puedes pedir que borremos tu cuenta, tu nombre de las clasificaciones, un club o un pack escribiendo a shadow.codes.estudio@gmail.com. Indica el nombre, el club o el título del pack."],
  ["h", "8. Denunciar contenido"],
  ["p", "Si ves un nombre, un club o un pack ofensivo o que vulnere tus derechos, avísanos en shadow.codes.estudio@gmail.com y lo revisaremos."],
  ["h", "9. Menores"],
  ["p", "Si tienes menos de 14 años, pide permiso a tus padres o tutores antes de crear una cuenta o subir archivos, y usa siempre un apodo."],
  ["h", "10. Tus derechos"],
  ["p", "Puedes pedir el acceso, la rectificación o el borrado de tus datos, u oponerte a su tratamiento, escribiendo a shadow.codes.estudio@gmail.com. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es)."],
  ["h", "11. Cambios"],
  ["p", "Si cambiamos esta política, publicaremos la nueva versión en esta página."],
];

const DATA: Record<string, Block[]> = {
  ...(data as unknown as Record<string, Block[]>),
  "trivial-chess": trivialChess,
};

/** Generic Shadow Codes policy for apps without their own text yet. */
const generic = (name: string): Block[] => [
  ["p", "Última actualización: 9 de noviembre de 2026"],
  ["h", "1. Datos que recogemos"],
  ["p", `${name} no pide registro ni recoge datos personales identificativos. El progreso, las puntuaciones y los ajustes se guardan solo en tu dispositivo.`],
  ["h", "2. Servicios de terceros"],
  ["p", "Google Play puede tratar datos técnicos (modelo de dispositivo, informes de errores) según su propia política de privacidad. No vendemos ni compartimos datos con terceros."],
  ["h", "3. Menores"],
  ["p", "La app es apta para todas las edades y no recoge conscientemente información de menores."],
  ["h", "4. Eliminación de datos"],
  ["p", "Al desinstalar la app se borran todos los datos guardados en el dispositivo. Para cualquier consulta, escríbenos al correo indicado abajo."],
];

export const hasOwnPrivacy = (slug: string) => slug in DATA;
export const getPrivacy = (slug: string, name: string): Block[] => DATA[slug] ?? generic(name);

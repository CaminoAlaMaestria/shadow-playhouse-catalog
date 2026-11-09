import data from "./privacy-data.json";

export type Block = ["h" | "p" | "li", string];
const DATA = data as unknown as Record<string, Block[]>;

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

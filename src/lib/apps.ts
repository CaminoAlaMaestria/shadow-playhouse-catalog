import interclubs from "@/assets/interclubs.jpg";
import knights from "@/assets/knights-leap.jpg";
import ajedrez from "@/assets/ajedrez-alt.jpg";
import dama from "@/assets/dama-rush.jpg";

export const CONTACT_EMAIL = "shadow_codes@hotmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/shadow_codes.estudio/";
export const INSTAGRAM_HANDLE = "@shadow_codes.estudio";

export type AppInfo = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: "published" | "soon";
  description: string;
  features: string[];
  requirements: string[];
  screenshots: string[];
  playUrl?: string;
  /** YouTube embed URL or MP4 URL. Empty = placeholder shown. */
  video?: string;
};

export const APPS: AppInfo[] = [
  {
    slug: "interclubs-facv",
    name: "Interclubs FACV",
    tagline: "Resultados, clubes y sedes de la federación en tu bolsillo.",
    category: "Deportes",
    status: "published",
    description:
      "App oficial para consultar resultados de las jornadas Interclubs, información de clubes participantes y ubicación de las sedes de la federación.",
    features: [
      "Resultados actualizados por jornada y categoría",
      "Directorio de clubes participantes",
      "Sedes con ubicación y acceso rápido al mapa",
      "Interfaz oscura, rápida y ligera",
    ],
    requirements: ["Android 5.0 o superior", "Conexión a Internet", "~15 MB de espacio"],
    screenshots: [interclubs],
    playUrl: "https://play.google.com/store/apps/details?id=io.kodular.adrianmpts.InterclubsFacv",
  },
  {
    slug: "knights-leap",
    name: "Knight's Leap",
    tagline: "Arcade táctico: domina el salto del caballo.",
    category: "Puzzle · Arcade",
    status: "soon",
    description:
      "Un puzzle arcade en el que guías al caballo de ajedrez con su icónico salto en L para alcanzar objetivos, esquivar piezas y superar niveles cada vez más tácticos.",
    features: [
      "Niveles de dificultad progresiva",
      "Mecánica basada en el movimiento real del caballo",
      "Puntuaciones y récords",
      "Estética neón en tonos azules",
    ],
    requirements: ["Android 7.0 o superior", "Juego sin conexión"],
    screenshots: [knights],
  },
  {
    slug: "ajedrez-alternativo",
    name: "Ajedrez Alternativo",
    tagline: "Variantes y nuevas formas de jugar al ajedrez.",
    category: "Estrategia · Tablero",
    status: "soon",
    description:
      "Redescubre el ajedrez con tableros, reglas y modos alternativos: variantes clásicas y creaciones propias para mentes estratégicas.",
    features: [
      "Múltiples variantes de reglas",
      "Tableros alternativos",
      "Modo contra IA y local",
      "Tutoriales integrados por variante",
    ],
    requirements: ["Android 7.0 o superior"],
    screenshots: [ajedrez],
  },
  {
    slug: "dama-rush",
    name: "Queen's Gambit Arcade",
    tagline: "Dama Rush: supervivencia arcade sobre el tablero.",
    category: "Arcade · Supervivencia",
    status: "soon",
    description:
      "Controla a la dama y sobrevive a oleadas de piezas enemigas. Combos, poderes y desafíos contrarreloj en un arcade frenético con alma de ajedrez.",
    features: [
      "Oleadas de dificultad creciente",
      "Sistema de combos y poderes",
      "Desafíos contrarreloj",
      "Clasificaciones de supervivencia",
    ],
    requirements: ["Android 8.0 o superior"],
    screenshots: [dama],
  },
];

export const getApp = (slug: string) => APPS.find((a) => a.slug === slug);

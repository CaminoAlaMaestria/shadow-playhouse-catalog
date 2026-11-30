import interclubs from "@/assets/interclubs.jpg";
import krCover from "@/assets/knight-rush-cover.jpg.asset.json";
import krPlay from "@/assets/knight-rush-gameplay.png.asset.json";
import krIcon from "@/assets/knight-rush-icon.jpg.asset.json";
import aaBoard from "@/assets/ajedrez-alternativo-tablero.png.asset.json";
import drCover from "@/assets/dama-rush-cover.png.asset.json";
import drHome from "@/assets/dama-rush-home.png.asset.json";
import drPlay from "@/assets/dama-rush-gameplay.png.asset.json";
import iManager from "@/assets/icons/interclubs-manager-26.png.asset.json";
import iFacv from "@/assets/icons/interclubs-facv.png.asset.json";
import iRook from "@/assets/icons/rook-rush.png.asset.json";
import iMochila from "@/assets/icons/mochila-digital.png.asset.json";
import iAlfil from "@/assets/icons/alfil-rompeplatos.png.asset.json";
import iPeon from "@/assets/icons/peon-arcade.png.asset.json";
import iPrimitiva from "@/assets/icons/interclubs26-primitiva-xativa.png.asset.json";
import iXativa from "@/assets/icons/ajedrez-xativa.png.asset.json";
import iBarras from "@/assets/icons/lector-codigo-barras.png.asset.json";
import iPgn from "@/assets/icons/pgn-scribe.png.asset.json";
import iTrivial from "@/assets/icons/trivial-chess.png.asset.json";
import iMasnou from "@/assets/icons/torneo-masnou.png.asset.json";
import iSazon from "@/assets/icons/sazon-recetario.png.asset.json";
import iCromos from "@/assets/icons/cromos-ajedrez.png.asset.json";

export const CONTACT_EMAIL = "shadow_codes@hotmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/shadow_codes.estudio/";
export const INSTAGRAM_HANDLE = "@shadow_codes.estudio";
export const PUBLISHER_URL = "https://play.google.com/store/search?q=pub%3AShadow_codes%20x%20LCC&c=apps";

export const FILTERS = ["Todas", "Juegos", "Deportes/Ajedrez", "Herramientas", "Utilidades"] as const;
export type Filter = (typeof FILTERS)[number];

export type AppInfo = {
  slug: string;
  name: string;
  tagline: string;
  /** Google Play category label */
  category: string;
  group: Exclude<Filter, "Todas">;
  status: "published" | "soon";
  description: string;
  features: string[];
  requirements: string[];
  icon?: string;
  screenshots: string[];
  /** Wide cover artwork shown on cards */
  cover?: string;
  playUrl?: string;
  /** YouTube embed URL or MP4 URL. Empty = placeholder shown. */
  video?: string;
};

const search = (q: string) =>
  `https://play.google.com/store/search?q=${encodeURIComponent(q + " Shadow_codes")}&c=apps`;

const REQ = ["Android 5.0 o superior", "Conexión a Internet recomendada"];

type P = Omit<AppInfo, "status" | "requirements" | "screenshots" | "playUrl"> &
  Partial<Pick<AppInfo, "requirements" | "screenshots" | "playUrl">>;
const pub = (a: P): AppInfo => ({
  status: "published",
  requirements: REQ,
  screenshots: [],
  playUrl: search(a.name),
  ...a,
});

export const APPS: AppInfo[] = [
  pub({
    slug: "interclubs-manager-26", video: "https://www.youtube.com/embed/TkGE1vlsXX4", name: "Interclubs Manager 26", category: "Juegos de mesa", group: "Juegos", icon: iManager.url,
    tagline: "Gestiona tu club de ajedrez y llévalo a lo más alto.",
    description: "Juego de gestión en el que diriges un club de ajedrez durante la temporada Interclubs: plantilla, alineaciones y resultados.",
    features: ["Gestión de plantilla y alineaciones", "Temporada completa de Interclubs", "Progresión del club", "Estética ilustrada"],
  }),
  pub({
    slug: "interclubs-facv", name: "Interclubs FACV", category: "Deportes", group: "Deportes/Ajedrez", icon: iFacv.url,
    tagline: "Resultados, clubes y sedes de la federación en tu bolsillo.",
    description: "App oficial para consultar resultados de las jornadas Interclubs, información de clubes participantes y sedes de la federación.",
    features: ["Resultados por jornada y categoría", "Directorio de clubes", "Sedes con acceso al mapa", "Interfaz rápida y ligera"],
    screenshots: [interclubs],
    playUrl: "https://play.google.com/store/apps/details?id=io.kodular.adrianmpts.InterclubsFacv",
  }),
  pub({
    slug: "rook-rush", name: "Rook Rush", category: "Arcade", group: "Juegos", icon: iRook.url,
    tagline: "Arcade de velocidad protagonizado por la torre.",
    description: "Lanza la torre a toda velocidad por un tablero neón, esquiva obstáculos y bate tu récord.",
    features: ["Partidas rápidas", "Dificultad creciente", "Récords de puntuación", "Estética neón"],
  }),
  pub({
    slug: "mochila-digital", name: "Mochila Digital", category: "Educación", group: "Herramientas", icon: iMochila.url,
    tagline: "Organiza tareas, horarios y material escolar.",
    description: "Herramienta educativa para llevar el control de deberes, asignaturas y material de clase en un solo lugar.",
    features: ["Agenda de tareas", "Horario de asignaturas", "Recordatorios", "Uso sencillo para estudiantes"],
  }),
  pub({
    slug: "alfil-rompeplatos", name: "Alfil Rompeplatos", category: "Juegos de mesa", group: "Juegos", icon: iAlfil.url,
    tagline: "Rompe platos con las diagonales del alfil.",
    description: "Juego casual en el que mueves el alfil en diagonal para romper platos y encadenar combos.",
    features: ["Movimiento real del alfil", "Combos y puntuación", "Niveles cortos", "Ideal para aprender ajedrez"],
  }),
  pub({
    slug: "peon-arcade", name: "Peón Arcade", category: "Juegos de mesa", group: "Juegos", icon: iPeon.url,
    tagline: "El peón como nunca lo has jugado.",
    description: "Arcade minimalista en el que guías al peón por el tablero hasta coronar evitando las piezas rivales.",
    features: ["Controles sencillos", "Objetivo: coronar", "Puntuaciones", "Diseño minimalista"],
  }),
  pub({
    slug: "interclubs26-primitiva-xativa", name: "Interclubs26 Primitiva-Xàtiva", category: "Deportes", group: "Deportes/Ajedrez", icon: iPrimitiva.url,
    tagline: "La temporada 2026 del Club Ajedrez La Primitiva Xàtiva.",
    description: "Consulta equipos, calendario y resultados del Club de Ajedrez La Primitiva de Xàtiva en el Interclubs 2026.",
    features: ["Equipos y jugadores", "Calendario de encuentros", "Resultados", "Noticias del club"],
  }),
  pub({
    slug: "ajedrez-xativa", name: "Ajedrez Xàtiva", category: "Deportes", group: "Deportes/Ajedrez", icon: iXativa.url,
    tagline: "Toda la actividad ajedrecística de Xàtiva.",
    description: "Información de torneos, actividades y novedades del ajedrez en Xàtiva.",
    features: ["Torneos y eventos", "Clasificaciones", "Avisos y novedades", "Contacto con el club"],
  }),
  pub({
    slug: "lector-codigo-barras", name: "Lector código de barras", category: "Compras", group: "Utilidades", icon: iBarras.url,
    tagline: "Escanea códigos de barras al instante.",
    description: "Utilidad para escanear códigos de barras con la cámara y consultar o guardar los productos escaneados.",
    features: ["Escaneo rápido con cámara", "Historial de escaneos", "Compartir resultados", "Ligera y sin complicaciones"],
    requirements: ["Android 5.0 o superior", "Cámara"],
  }),
  pub({
    slug: "pgn-scribe", video: "https://www.youtube.com/embed/D8qSe4i5Y-4", name: "PGN Scribe", category: "Deportes", group: "Deportes/Ajedrez", icon: iPgn.url,
    tagline: "Anota tus partidas de ajedrez en formato PGN.",
    description: "Planilla digital para registrar partidas, exportarlas en PGN y analizarlas después.",
    features: ["Anotación jugada a jugada", "Exportación PGN", "Archivo de partidas", "Compartir partidas"],
  }),
  pub({
    slug: "trivial-chess", name: "Trivial Chess: Camino a la Maestría", category: "Juegos de mesa", group: "Juegos", icon: iTrivial.url,
    tagline: "Preguntas de ajedrez para llegar a Maestro.",
    description: "Juego de preguntas sobre historia, reglas, jugadores y aperturas de ajedrez con progresión por niveles.",
    features: ["Cientos de preguntas", "Categorías temáticas", "Progresión hasta la maestría", "Diversión para todas las edades"],
  }),
  pub({
    slug: "torneo-masnou", name: "Torneo Masnou by SC", category: "Deportes", group: "Deportes/Ajedrez", icon: iMasnou.url,
    tagline: "App oficial del torneo de ajedrez de El Masnou.",
    description: "Emparejamientos, clasificaciones e información práctica del torneo de ajedrez de El Masnou.",
    features: ["Emparejamientos por ronda", "Clasificación en vivo", "Información del torneo", "Avisos a jugadores"],
  }),
  pub({
    slug: "sazon-recetario", video: "https://www.youtube.com/embed/4G5DDk5QHbE", name: "Sazón: tu recetario con IA", category: "Comer y beber", group: "Utilidades", icon: iSazon.url,
    tagline: "Tu recetario personal con ayuda de la IA.",
    description: "Guarda tus recetas y genera nuevas ideas de cocina con inteligencia artificial a partir de los ingredientes que tienes.",
    features: ["Recetario personal", "Ideas de recetas con IA", "Búsqueda por ingredientes", "Lista de la compra"],
  }),
  pub({
    slug: "cromos-ajedrez", video: "https://www.youtube.com/embed/aySkQGEywz4", name: "Cromos de Ajedrez", category: "Deportes", group: "Deportes/Ajedrez", icon: iCromos.url,
    tagline: "Colecciona cromos de piezas y jugadores.",
    description: "Colecciona, intercambia y completa álbumes de cromos de ajedrez con códigos QR.",
    features: ["Álbumes coleccionables", "Cromos con QR", "Intercambio", "Diseño premium"],
  }),
  {
    slug: "knights-leap", name: "Knight Rush", category: "Puzzle · Arcade", group: "Juegos", status: "published",
    playUrl: search("Knight Rush"),
    tagline: "Salta. Resuelve. Escapa. Repite.",
    description: "Un puzzle arcade en el que guías al caballo con su salto en L por mundos llenos de trampas: el suelo es lava, salta de mueble en mueble y recoge las gemas.",
    features: ["Dificultad progresiva", "Movimiento real del caballo", "Puntuaciones y récords", "Estética neón"],
    requirements: ["Android 7.0 o superior", "Juego sin conexión"],
    icon: krIcon.url,
    cover: krCover.url,
    screenshots: [krPlay.url],
  },
  {
    slug: "ajedrez-alternativo", name: "Ajedrez Alternativo", category: "Estrategia · Tablero", group: "Juegos", status: "soon",
    tagline: "Variantes y nuevas formas de jugar al ajedrez.",
    description: "Redescubre el ajedrez con tableros, reglas y modos alternativos para mentes estratégicas.",
    requirements: ["Android 7.0 o superior"],
    features: ["Come-come: pierde todas tus piezas para ganar", "Correlativo: encadena jugadas", "Azar: los dados deciden", "Renacer: cada pieza tiene otra oportunidad"],
    screenshots: [aaBoard.url],
  },
  {
    slug: "dama-rush", name: "Dama Rush", category: "Arcade · Ajedrez", group: "Juegos", status: "published",
    playUrl: "https://play.google.com/store/apps/details?id=app.lovable.queen_of_gems.twa",
    tagline: "Arcade de la Dama de ajedrez. Piensa, desliza, conquista.",
    description: "Domina la pieza más poderosa del tablero: filas, columnas y diagonales sin límite, capturas en combo, dobles amenazas, clavadas y defensa por oleadas.",
    features: ["Niveles arcade", "Colecciona joyas", "Desbloquea mundos", "Lecciones de movimiento de la dama"],
    requirements: ["Android 8.0 o superior"],
    cover: drCover.url,
    screenshots: [drHome.url, drPlay.url],
  },
];

export const getApp = (slug: string) => APPS.find((a) => a.slug === slug);

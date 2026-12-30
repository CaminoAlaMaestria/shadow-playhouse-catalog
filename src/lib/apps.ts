import interclubs from "@/assets/interclubs.jpg";
import krCover from "@/assets/knight-rush-cover.jpg";
import krPlay from "@/assets/knight-rush-gameplay.png";
import krIcon from "@/assets/knight-rush-icon.jpg";
import aaBoard from "@/assets/ajedrez-alternativo-tablero.png";
import drCover from "@/assets/dama-rush-cover.png";
import drHome from "@/assets/dama-rush-home.png";
import drPlay from "@/assets/dama-rush-gameplay.png";
import dvdCover from "@/assets/dvd-retro-studio-cover.png";
import dvdShot1 from "@/assets/dvd-retro-studio-1.jpg";
import dvdShot2 from "@/assets/dvd-retro-studio-2.jpg";
import dvdShot3 from "@/assets/dvd-retro-studio-3.jpg";
import dvdShot4 from "@/assets/dvd-retro-studio-4.jpg";
import dvdShot5 from "@/assets/dvd-retro-studio-5.jpg";
import iManager from "@/assets/icons/interclubs-manager-26.png";
import iFacv from "@/assets/icons/interclubs-facv.png";
import iRook from "@/assets/icons/rook-rush.png";
import iMochila from "@/assets/icons/mochila-digital.png";
import iAlfil from "@/assets/icons/alfil-rompeplatos.png";
import iPeon from "@/assets/icons/peon-arcade.png";
import iPrimitiva from "@/assets/icons/interclubs26-primitiva-xativa.png";
import axInicio from "@/assets/ajedrez-xativa-inicio.svg";
import axJugar from "@/assets/ajedrez-xativa-jugar.svg";
import axClub from "@/assets/ajedrez-xativa-club.svg";
import axPro from "@/assets/ajedrez-xativa-ajedrez-pro.svg";
import axMov2 from "@/assets/ajedrez-xativa-movimientos-2.svg";
import ic27Inicio from "@/assets/interclubs-27-inicio.svg";
import ic27Mas from "@/assets/interclubs-27-mas.svg";
import ic27Tablero from "@/assets/interclubs-27-tablero.svg";
import ic27Grupos from "@/assets/interclubs-27-grupos.svg";
import ic27Ranking from "@/assets/interclubs-27-ranking.svg";
import iBarras from "@/assets/icons/lector-codigo-barras.png";
import iPgn from "@/assets/icons/pgn-scribe.png";
import iTrivial from "@/assets/icons/trivial-chess.png";
import iMasnou from "@/assets/icons/torneo-masnou.png";
import iSazon from "@/assets/icons/sazon-recetario.png";
import iCromos from "@/assets/icons/cromos-ajedrez.png";
import iDama from "@/assets/icons/dama-rush.png";
import iDvd from "@/assets/icons/dvd-retro-studio.png";
const axIcon = "https://ajedrez-xativa-app.vercel.app/icons/icon-512.png";
const axCover = "https://ajedrez-xativa-app.vercel.app/assets/hero.jpg";
const ic27Icon = "https://interclubs-xativa-2027.vercel.app/assets/assets/icon.3e092f1941010450830f2249f6dc7bbe.png";
const ic27Cover = "https://interclubs-xativa-2027.vercel.app/assets/assets/piezas.9fd74e493b3d649a2cf0a6bd1ddb8340.jpg";

export const CONTACT_EMAIL = "shadow.codes.estudio@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/shadow_codes.estudio/";
export const INSTAGRAM_HANDLE = "@shadow_codes.estudio";
export const PUBLISHER_URL = "https://play.google.com/store/search?q=pub%3AShadow_codes%20x%20LCC&c=apps";

export const FILTERS = ["Utilidades", "Herramientas", "Juegos", "Todas"] as const;
export type Filter = (typeof FILTERS)[number];

export type AppInfo = {
  slug: string;
  name: string;
  tagline: string;
  /** Google Play category label */
  category: string;
  group: Exclude<Filter, "Todas">;
  status: "published" | "soon" | "discontinued";
  description: string;
  features: string[];
  requirements: string[];
  icon?: string;
  screenshots: string[];
  /** Wide cover artwork shown on cards */
  cover?: string;
  playUrl?: string;
  /** Optional live web/PWA URL */
  webUrl?: string;
  /** YouTube embed URL or MP4/WebM URL. Empty = placeholder shown. */
  video?: string;
  /** Optional longer walkthrough video, same formats as video. */
  walkthrough?: string;
  /** Optional explainer video; base64 parts in order when split for upload. */
  explainer?: string[];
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
    slug: "interclubs-manager-26", video: "https://www.youtube.com/embed/TkGE1vlsXX4", name: "Interclubs Manager 26", category: "Juegos de mesa", group: "Juegos", icon: iManager,
    tagline: "Gestiona tu club de ajedrez y llévalo a lo más alto.",
    description: "Juego de gestión en el que diriges un club de ajedrez durante la temporada Interclubs: plantilla, alineaciones y resultados.",
    features: ["Gestión de plantilla y alineaciones", "Temporada completa de Interclubs", "Progresión del club", "Estética ilustrada"],
  }),
  {
    slug: "interclubs-facv", name: "Interclubs FACV", category: "Utilidades", group: "Utilidades", status: "discontinued", icon: iFacv,
    tagline: "Resultados, clubes y sedes de la federación en tu bolsillo.",
    description: "App oficial para consultar resultados de las jornadas Interclubs, información de clubes participantes y sedes de la federación.",
    features: ["Resultados por jornada y categoría", "Directorio de clubes", "Sedes con acceso al mapa", "Interfaz rápida y ligera"],
    requirements: REQ,
    screenshots: [interclubs],
  },
  pub({
    slug: "rook-rush", name: "Rook Rush", category: "Arcade", group: "Juegos", icon: iRook,
    tagline: "Arcade de velocidad protagonizado por la torre.",
    description: "Lanza la torre a toda velocidad por un tablero neón, esquiva obstáculos y bate tu récord.",
    features: ["Partidas rápidas", "Dificultad creciente", "Récords de puntuación", "Estética neón"],
  }),
  pub({
    slug: "mochila-digital", name: "Mochila Digital", category: "Educación", group: "Utilidades", icon: iMochila,
    tagline: "Organiza tareas, horarios y material escolar.",
    description: "Herramienta educativa para llevar el control de deberes, asignaturas y material de clase en un solo lugar.",
    features: ["Agenda de tareas", "Horario de asignaturas", "Recordatorios", "Uso sencillo para estudiantes"],
  }),
  pub({
    slug: "alfil-rompeplatos", name: "Alfil Rompeplatos", category: "Juegos de mesa", group: "Juegos", icon: iAlfil,
    tagline: "Rompe platos con las diagonales del alfil.",
    description: "Juego casual en el que mueves el alfil en diagonal para romper platos y encadenar combos.",
    features: ["Movimiento real del alfil", "Combos y puntuación", "Niveles cortos", "Ideal para aprender ajedrez"],
  }),
  pub({
    slug: "peon-arcade", name: "Peón Arcade", category: "Juegos de mesa", group: "Juegos", icon: iPeon,
    tagline: "El peón como nunca lo has jugado.",
    description: "Arcade minimalista en el que guías al peón por el tablero hasta coronar evitando las piezas rivales.",
    features: ["Controles sencillos", "Objetivo: coronar", "Puntuaciones", "Diseño minimalista"],
  }),
  {
    slug: "interclubs26-primitiva-xativa", name: "Interclubs26 Primitiva-Xàtiva", category: "Utilidades", group: "Utilidades", status: "discontinued", icon: iPrimitiva,
    tagline: "La temporada 2026 del Club Ajedrez La Primitiva Xàtiva.",
    description: "Consulta equipos, calendario y resultados del Club de Ajedrez La Primitiva de Xàtiva en el Interclubs 2026.",
    features: ["Equipos y jugadores", "Calendario de encuentros", "Resultados", "Noticias del club"],
    requirements: REQ,
    screenshots: [],
  },
  pub({
    slug: "ajedrez-xativa", name: "Ajedrez Xàtiva", category: "Utilidades", group: "Utilidades", icon: axIcon,
    tagline: "App oficial del Club Ajedrez La Primitiva Xàtiva.",
    description: "Noticias del club, redes sociales, retos para aprender a mover las piezas, tablero libre y los juegos Ajedrez Pro y Movimientos 2, también sin conexión. Instalable en iPhone y Android desde la web.",
    features: ["Noticias y redes del club", "Reto de movimientos de 14 niveles", "Tablero libre y Ajedrez Pro", "Movimientos 2 y juego sin conexión"],
    cover: axCover,
    video: "/videos/ajedrez-xativa.webm.b64.txt",
    screenshots: [axInicio, axJugar, axPro, axMov2, axClub],
    webUrl: "https://ajedrez-xativa-app.vercel.app",
  }),
  pub({
    slug: "lector-codigo-barras", name: "Lector código de barras", category: "Compras", group: "Herramientas", icon: iBarras,
    tagline: "Escanea códigos de barras al instante.",
    description: "Utilidad para escanear códigos de barras con la cámara y consultar o guardar los productos escaneados.",
    features: ["Escaneo rápido con cámara", "Historial de escaneos", "Compartir resultados", "Ligera y sin complicaciones"],
    requirements: ["Android 5.0 o superior", "Cámara"],
  }),
  pub({
    slug: "pgn-scribe", video: "https://www.youtube.com/embed/D8qSe4i5Y-4", name: "PGN Scribe", category: "Herramientas", group: "Herramientas", icon: iPgn,
    tagline: "Anota tus partidas de ajedrez en formato PGN.",
    description: "Planilla digital para registrar partidas, exportarlas en PGN y analizarlas después.",
    features: ["Anotación jugada a jugada", "Exportación PGN", "Archivo de partidas", "Compartir partidas"],
  }),
  pub({
    slug: "trivial-chess", name: "Trivial Chess: Camino a la Maestría", category: "Juegos de mesa", group: "Juegos", icon: iTrivial,
    tagline: "Preguntas de ajedrez para llegar a Maestro.",
    description: "Juego de preguntas sobre historia, reglas, jugadores y aperturas de ajedrez con progresión por niveles.",
    features: ["Cientos de preguntas", "Categorías temáticas", "Progresión hasta la maestría", "Diversión para todas las edades"],
  }),
  pub({
    slug: "torneo-masnou", name: "Torneo Masnou by SC", category: "Herramientas", group: "Herramientas", icon: iMasnou,
    tagline: "App oficial del torneo de ajedrez de El Masnou.",
    description: "Emparejamientos, clasificaciones e información práctica del torneo de ajedrez de El Masnou.",
    features: ["Emparejamientos por ronda", "Clasificación en vivo", "Información del torneo", "Avisos a jugadores"],
  }),
  pub({
    slug: "sazon-recetario", video: "https://www.youtube.com/embed/4G5DDk5QHbE", name: "Sazón: tu recetario con IA", category: "Comer y beber", group: "Utilidades", icon: iSazon,
    tagline: "Tu recetario personal con ayuda de la IA.",
    description: "Guarda tus recetas y genera nuevas ideas de cocina con inteligencia artificial a partir de los ingredientes que tienes.",
    features: ["Recetario personal", "Ideas de recetas con IA", "Búsqueda por ingredientes", "Lista de la compra"],
  }),
  pub({
    slug: "cromos-ajedrez", video: "https://www.youtube.com/embed/aySkQGEywz4", name: "Cromos de Ajedrez", category: "Utilidades", group: "Utilidades", icon: iCromos,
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
    icon: krIcon,
    cover: krCover,
    screenshots: [krPlay],
  },
  {
    slug: "ajedrez-alternativo", name: "Evolution Chess", category: "Estrategia · Tablero", group: "Juegos", status: "soon",
    tagline: "Variantes y nuevas formas de jugar al ajedrez.",
    description: "Redescubre el ajedrez con tableros, reglas y modos alternativos para mentes estratégicas.",
    requirements: ["Android 7.0 o superior"],
    features: ["Come-come: pierde todas tus piezas para ganar", "Correlativo: encadena jugadas", "Azar: los dados deciden", "Renacer: cada pieza tiene otra oportunidad"],
    screenshots: [aaBoard],
  },
  {
    slug: "dama-rush", name: "Dama Rush", category: "Arcade · Ajedrez", group: "Juegos", status: "published",
    playUrl: "https://play.google.com/store/apps/details?id=app.lovable.queen_of_gems.twa",
    tagline: "Arcade de la Dama de ajedrez. Piensa, desliza, conquista.",
    description: "Domina la pieza más poderosa del tablero: filas, columnas y diagonales sin límite, capturas en combo, dobles amenazas, clavadas y defensa por oleadas.",
    features: ["Niveles arcade", "Colecciona joyas", "Desbloquea mundos", "Lecciones de movimiento de la dama"],
    requirements: ["Android 8.0 o superior"],
    icon: iDama,
    cover: drCover,
    screenshots: [drHome, drPlay],
  },
  {
    slug: "dvd-retro-studio",
    name: "DVD Retro Studio",
    category: "Reproductores y editores de vídeo",
    group: "Utilidades",
    status: "published",
    playUrl: "https://play.google.com/store/apps/details?id=app.vercel.dvd_retro_studio.twa",
    video: "/videos/dvd-retro-studio-demo.webm",
    tagline: "Convierte tus vídeos y recuerdos en un DVD interactivo o cinta VHS.",
    description:
      "Creador y estudio multimedia retro con 7 menús animados en tiempo real (DVD clásico, VHS años 90, Neón 80s, Blu-ray cristal, Cine 35mm, Retro Consolas y Galaxia), pases de fotos con música, reproductor DVD con capítulos, estudio multipista con selector multicámara, PiP pantalla+cámara y captura VHS por USB.",
    features: [
      "7 diseños de menú DVD/VHS con botones interactivos y vista previa en vivo",
      "Estudio de grabación multicámara, PiP pantalla+cámara y captura VHS por USB",
      "Editor de títulos, capítulos, subtítulos, audio multipista y pases de fotos",
      "Efectos CRT, scanlines, tracking VHS y exportación local 100 % privada",
    ],
    requirements: [
      "Android 8.0 o superior / Navegador moderno (PWA)",
      "Cámara, micrófono o capturadora USB opcionales para el Estudio",
      "Almacenamiento local en el dispositivo",
    ],
    icon: iDvd,
    cover: dvdCover,
    screenshots: [dvdShot1, dvdShot2, dvdShot3, dvdShot4, dvdShot5],
  },
  {
    slug: "interclubs-xativa-2027", name: "Interclubs Xàtiva 2027", category: "Utilidades", group: "Utilidades", status: "published",
    video: "/videos/interclubs-27-trailer.mp4.b64.txt",
    walkthrough: "/videos/interclubs-27-paseo.mp4.b64.txt",
    explainer: [
      "/videos/interclubs-27-explicativo.webm.part1.b64.txt",
      "/videos/interclubs-27-explicativo.webm.part2.b64.txt",
    ],
    playUrl: search("Interclubs Xàtiva 2027"),
    tagline: "Orden de fuerza, sedes, ranking y rivales del Interclubs de ajedrez 2027.",
    description: "Esta app reúne la información del Interclubs de ajedrez 2027 para jugadores, delegados y familias, sin necesidad de registrarse. Consulta el orden de fuerza y el reglamento, las sedes de juego, el ranking y los resultados, conoce a tus rivales con Chess Stalker y revisa los grupos y categorías con ascensos y descensos.",
    features: ["Orden de fuerza, ELO y reglamento", "Sedes de juego, calendario y fechas clave", "Ranking y resultados, con accesos a FACV y FIDE", "Rivales y Chess Stalker: orden de fuerzas, ELO y partidas", "Grupos y categorías con ascensos y descensos", "Diario con las últimas noticias", "Sin registro, con política de privacidad clara"],
    requirements: ["Android 8.0 o superior", "Conexión a Internet recomendada"],
    icon: ic27Icon,
    cover: ic27Cover,
    screenshots: [ic27Inicio, ic27Mas, ic27Tablero, ic27Grupos, ic27Ranking],
    webUrl: "https://interclubs-xativa-2027.vercel.app",
  },

];

export const getApp = (slug: string) => APPS.find((a) => a.slug === slug);

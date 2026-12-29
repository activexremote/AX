import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  sassOptions: {
    includePaths: [path.join(process.cwd(), "node_modules")],
    // "mixed-decls" ya no es una deprecación de Sass: seguir silenciándola
    // es justo lo que hacía saltar un aviso en cada .scss del proyecto.
    silenceDeprecations: ["global-builtin", "import"],
  },
  transpilePackages: ["@carbon/react", "@carbon/icons-react", "@carbon/styles"],
  // PDFKit lee sus fuentes base (los .afm de Helvetica) del disco, con rutas
  // relativas a su propio paquete. Empaquetarlo rompe esas rutas y el PDF
  // falla al escribir la primera letra: se deja fuera del bundle.
  //
  // unpdf (el texto de los PDF que se suben al asistente) trae su propio
  // PDF.js y lo carga con un import dinámico: fuera del bundle también.
  //
  // ffmpeg-static (los vídeos de los banners) resuelve la ruta de su binario
  // desde su propia carpeta: también fuera.
  serverExternalPackages: ["pdfkit", "unpdf", "ffmpeg-static"],
  // Y además hay que llevarse sus .afm a la función.
  //
  // PDFKit abre las métricas de Helvetica con
  // `readFileSync(__dirname + "/data/Helvetica.afm")`. Esa ruta se construye
  // en tiempo de ejecución, así que el rastreador de ficheros de Next no la
  // ve y en producción la función se despliega sin los .afm: el PDF revienta
  // al escribir la primera letra, y sólo allí, nunca en local.
  outputFileTracingIncludes: {
    // El PDF del playbook comercial: fuera de public/, se lee del disco.
    "/admin/comercial/playbook/pdf": ["./private/comercial/**"],
    // Los corchetes de la ruta dinámica, escapados: la clave es un glob.
    "/admin/comercial/material/archivo/\\[nombre\\]": ["./private/comercial/**"],
    // Los descargables de los challenges: fuera de public/, sólo con acceso.
    "/challenges/\\[slug\\]/descargas/\\[file\\]": ["./private/challenges/**"],
    "/lens/calculadora-matriculas/pdf": ["./node_modules/pdfkit/js/data/**"],
    // Las piezas de banners se componen con Inter estática leída del disco
    // (Satori no entiende fuentes variables): misma historia que los .afm.
    "/admin/banners/render/[id]/[formato]": ["./src/lib/banners/fonts/**"],
    "/admin/banners/[id]/zip": ["./src/lib/banners/fonts/**"],
    "/admin/banners/galeria/descargar": ["./src/lib/banners/fonts/**"],
    // El vídeo: las fuentes y el binario de ffmpeg, que nadie importa.
    "/admin/banners/video/[id]/[formato]": ["./src/lib/banners/fonts/**", "./node_modules/ffmpeg-static/ffmpeg"],
    // El conector de Claude enseña y descarga banners: también compone piezas.
    "/api/mcp": ["./src/lib/banners/fonts/**"],
    // Los banners del programa de afiliados.
    "/afiliados/banner/[formato]": ["./src/lib/banners/fonts/**"],
    "/api/mcp/descarga": ["./src/lib/banners/fonts/**"],
    "/api/mcp/video": ["./src/lib/banners/fonts/**", "./node_modules/ffmpeg-static/ffmpeg"],
  },
  // La pantalla de «¿Conectar Claude?» no se puede meter en un iframe de otra
  // web: si se pudiera, alguien podría hacer que un administrador pulsara
  // «Permitir» sin saberlo.
  async headers() {
    return [
      // Los vídeos internos no se indexan, ni la página ni sus HTML estáticos.
      {
        source: "/privado/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
      {
        source: "/mcp/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        ],
      },
    ];
  },
  // Los cursos relámpago se retiraron de la venta (dic. 2026): sus páginas
  // llevan a los challenges. Quien compró uno lo sigue teniendo en el campus.
  async redirects() {
    return [
      { source: "/cursos-relampago/:slug*", destination: "/challenges", permanent: false },
      { source: "/en/cursos-relampago/:slug*", destination: "/en/challenges", permanent: false },
      { source: "/en/flash-courses/:slug*", destination: "/en/challenges", permanent: false },
    ];
  },
  experimental: {
    optimizePackageImports: ["@carbon/react", "@carbon/icons-react"],
    // Volver a una sección que se acaba de ver (ir y venir entre Módulos y
    // Tareas, o entre las pestañas de Publicaciones) sale de la memoria del
    // navegador durante 30 s en vez de pedirse otra vez al servidor. Lo que
    // cambia desde la propia web no queda viejo: las acciones del servidor
    // (revalidatePath) y router.refresh() vacían esa memoria.
    staleTimes: { dynamic: 30 },
    // Los documentos del asistente (/admin/asistente) se suben por server
    // action, y el límite por defecto es 1 MB: un PDF de calendario con
    // cuatro imágenes ya no entraba. 4 MB, que es lo que admite Vercel en el
    // cuerpo de una petición a una función.
    serverActions: {
      // 12 MB de archivo + el sobre de multipart. Lo sube el profesor al
      // crear una lección desde un PDF (ver lib/ingesta/formatos.ts).
      bodySizeLimit: "14mb",
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "jzmllhwkplpfmjddqknh.supabase.co",
      },
    ],
  },
};

export default nextConfig;

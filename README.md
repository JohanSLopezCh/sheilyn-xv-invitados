# Sheilyn Xv Invitados

Crea un SISTEMA DE INVITACIONES / DIRECTORIO DE INVITADOS (en español) para los XV años de Sheilyn Sofía Giraldo Villa. Replica exactamente esta lógica.

CONSTANTES (src/lib/invitados.ts):
INVITACION_BASE = "https://sheilyn-invitacion-15.lovable.app"
SITIO_URL = "https://sheilyn-xv-invitados.lovable.app"
CONFIRMADOR_URL = "https://sheilyn-xv-rsvp.lovable.app"
OG_PORTADA = SITIO_URL + "/og-portada.jpg"; OG_IMAGEN = SITIO_URL + "/og-directorio.jpg" (genera ambas imágenes de 1200x630 exactos, elegantes en crema, rosado, dorado y lila con "Sheilyn Sofía · Mis XV años" y el texto "Sistema de invitaciones" / "Directorio de invitados").

Interface Invitado { id, nombre, cupos, adultos, ninos, adolescentes, nota? }. LISTA (formato nombre|cupos|adultos|niños|adolescentes|nota; id = índice+1; 99 invitaciones, 191 personas; totales calculados):
Guerrero Villa|6|6|0|0|
Guerrero Romero|2|2|0|0|
Guardia Vargas|2|2|0|0|
Guardia Villa|5|5|0|0|
Chiquita|2|2|0|0|
Domínguez Díaz|3|3|0|0|
Díaz Villadiego|3|3|0|0|
Villa Julio|3|3|0|0|
Yayo|2|2|0|0|
Isamar|4|4|0|0|
Edicita|3|3|0|0|
Sandra|2|2|0|0|
Lolita|4|4|0|0|
Papo|3|3|0|0|
Riko|4|4|0|0|
Yenis Villa|3|3|0|0|
Luz Dari|2|2|0|0|
Tío Lino|2|2|0|0|
Molina Payares|3|3|0|0|
Yulissa|2|2|0|0|
Yuliana|2|2|0|0|
Yolieth|2|2|0|0|
Gordo|2|2|0|0|
Marelis|2|2|0|0|
William (familia)|2|2|0|0|
Edna|2|2|0|0|
Luz Mery|3|3|0|0|
Pancho|2|2|0|0|
Manand|2|2|0|0|
Tania|3|3|0|0|
Rosario|2|2|0|0|
Emerielis|4|4|0|0|
Yazir Eva|3|3|0|0|
Etilvia|4|4|0|0|
Amílkar|1|1|0|0|
Francia|1|1|0|0|
Daimer|1|1|0|0|
Keives|3|3|0|0|
Esther|2|2|0|0|
Kelly|2|2|0|0|
Yulissa G.|2|2|0|0|
Iris|3|3|0|0|
Carlos|2|2|0|0|
Lili|1|1|0|0|
Familia Caraballo|3|3|0|0|
Madehelen|2|2|0|0|
Cecilia|3|3|0|0|
Lidia|1|1|0|0|
Jhon Romero|2|2|0|0|
Sonia|2|2|0|0|
Leo|3|3|0|0|
Eduardo|2|2|0|0|
Jade Liah|2|2|0|0|
Blas de Lezo|1|1|0|0|
Nahomy|1|1|0|0|
Alexandra|2|2|0|0|
William (amigo)|1|1|0|0|
Yeranis|2|2|0|0|
Oriana|1|1|0|0|
Jesús|1|1|0|0|
Melanie|1|1|0|0|
Ariana|1|1|0|0|
Shakira|1|1|0|0|
Siary|1|1|0|0|
Palomino|1|1|0|0|
Lewis|2|2|0|0|
Samuel|1|1|0|0|
Hnos. Barrera|3|3|0|0|
Railer|1|1|0|0|
Yoy|1|1|0|0|
Santy|1|1|0|0|
Allen|1|1|0|0|
Nicolle|2|2|0|0|
Orley|1|1|0|0|
Shanck|1|1|0|0|
Los Mata|2|2|0|0|
Keirys|2|2|0|0|
Luifer|1|1|0|0|
Hnos. Lara|2|2|0|0|
Yosary|1|1|0|0|
Karen|1|1|0|0|
Hnos. Tordecilla|3|3|0|0|
Roimer|1|1|0|0|
Luciana|2|2|0|0|
Ángel G.|1|1|0|0|
Sofía C.|1|1|0|0|
Sara|1|1|0|0|
Abril|1|1|0|0|
Chelsea|1|1|0|0|
Yuliano|1|1|0|0|
Jhon Guzmán|1|1|0|0|
Shailyn|1|1|0|0|
Yina|1|1|0|0|
Julio|1|1|0|0|
Nina|1|1|0|0|
Rocío|1|1|0|0|
Edgar|1|1|0|0|
Chero|1|1|0|0|
Ana|1|1|0|0|

Funciones:
- personas(n): "1 persona" / "N personas".
- composicion(inv): "2 adultos · 1 niño" etc. (vacío si no aplica).
- linkInvitacion(inv): `${INVITACION_BASE}/?n=${encodeURIComponent(nombre) con %20→+ y %2C→,}&c=${cupos}`
- mensajeInvitacion(inv):
"✨🦋 *Invitación especial* 🦋✨

Hola *NOMBRE* 🤍
¡Estás invitado(a) / ¡Están invitados a celebrar los *XV años de Sheilyn Sofía*!

📅 Miércoles 23 de diciembre de 2026 · 8:30 p. m.
📍 Cll 13b #63-14 · Gloria 2
🎟️ Invitación válida para *N personas*

Oprime el link para ver tu invitación:
LINK"
(usa "¡Estás invitado(a)" si cupos=1 y "¡Están invitados" si >1; "1 persona" en singular).
- todosLosLinks(): "Nombre (N personas): link" por línea.

BACKEND (obligatorio): activa Lovable Cloud. Tabla public.invitaciones_enviadas (invitado_id integer PK, enviada boolean not null default true, updated_at timestamptz default now()); RLS activado con políticas públicas select/insert/update/delete para anon y authenticated; GRANT a anon, authenticated y service_role. El estado "Enviada" NUNCA solo en localStorage: src/lib/enviadas.ts con leerLocal/escribirLocal (clave "sheilyn-xv-enviadas-v1", solo caché), leerRemoto, guardarRemoto(id,v) (upsert con updated_at), subirVarias, conTimeout(p, 1500ms). Al cargar: pinta local, lee remoto, la primera vez sube las marcas locales que falten, y refresca en visibilitychange, focus y pageshow. marcar() guarda local + estado + remoto ANTES de abrir WhatsApp / copiar / compartir. NO insertes datos de prueba.

src/lib/compartir.ts: esCelular (Android|iPhone|iPad|iPod), enviarWhatsApp(msg) con https://api.whatsapp.com/send?text= (en celular window.location.href, en PC window.open nueva pestaña), puedeCompartir (celular + navigator.share), compartirTexto, copiarTexto (clipboard con fallback textarea).

RUTA / (portada): marco tipo tarjeta (borde dorado con contorno interior), ornamento SVG floral/mariposa dorado, "SISTEMA DE INVITACIONES", "Mis XV años" (serif mayúsculas espaciadas), nombre "Sheilyn Sofía" en fuente script grande con color dorado, debajo "Miércoles 23 de diciembre de 2026 · 8:30 p. m." y "Cll 13b #63-14 · Gloria 2". Todo centrado. Dos tarjetas de lujo (borde degradado dorado, sombra, brillo animado que cruza, leve inclinación 3D con el mouse en PC; sin animación con prefers-reduced-motion), con medallón numerado I y II:
 I) ícono Send, "Directorio de invitados", "Cada invitado recibe su invitación personalizada, con su nombre y su cupo, directo a su WhatsApp.", "99 INVITACIONES · 191 PERSONAS" (calculado), botón vino "Abrir directorio" → /directorio.
 II) ícono ClipboardCheck, "Confirmador de asistencia", "Descubre en tiempo real quién asistirá, cuántas personas los acompañarán y quién aún no ha respondido.", botón degradado dorado "Ver confirmaciones" → CONFIRMADOR_URL.
Footer pequeño "Tecnología realizada por Carlos Mario".

RUTA /directorio: botón fijo "← Inicio". Encabezado centrado: "Directorio de invitados", "Mis XV años" (serif mayúsculas espaciadas), nombre "Sheilyn Sofía" en fuente script grande con color dorado, debajo "Miércoles 23 de diciembre de 2026 · 8:30 p. m." y "Cll 13b #63-14 · Gloria 2". Todo centrado. 3 contadores: Invitaciones, Personas, Enviadas X/99. Buscador sin tildes, filtros Todas/Pendientes/Enviadas, botón "Copiar todos los links". Cada tarjeta: nombre grande, "N personas", composición, nota; checkbox a la derecha "Pendiente"/"✓ Enviada"; botones "Copiar invitación" (copia mensaje y marca enviada), "Ver invitación" (abre linkInvitacion en nueva pestaña), "Enviar por WhatsApp" (vino, marca enviada y abre WhatsApp) y "Compartir" (solo celular con navigator.share). Toasts con sonner.

PALETA (igual a la invitación https://sheilyn-invitacion-15.lovable.app), oklch en src/styles.css:
--background: oklch(96.5% 0.02 30); --card/--paper: oklch(97.5% 0.018 75) (crema); --foreground: oklch(30% 0.05 60);
--primary (vino): oklch(42% 0.09 5); --primary-foreground: oklch(97.5% 0.018 75);
--blush: oklch(93% 0.04 10); --rose: oklch(78% 0.08 5); --lilac: oklch(80% 0.08 310);
--gold: oklch(74% 0.11 80); --gold-deep: oklch(55% 0.1 70); --gold-light: oklch(90% 0.08 90);
--muted-foreground: oklch(50% 0.06 40); --border/--input: oklch(74% 0.11 80 / 0.55); --ring: oklch(74% 0.11 80).
Degradado dorado para detalles: linear-gradient(100deg, oklch(60% 0.1 70), oklch(88% 0.1 90) 30%, oklch(70% 0.12 75) 55%, oklch(93% 0.07 95) 75%, oklch(60% 0.1 70)).
Fuentes (<link> Google Fonts en __root.tsx): script = "Great Vibes", serif = "Cormorant Garamond".
Estilo: jardín encantado, romántico y elegante: fondo rosado/crema suave, tarjetas crema con borde dorado, botones principales vino, acentos dorados y lila, ornamentos florales/mariposa en SVG dorado. Mobile-first (iPhone y Android). Sin modo oscuro.

head(): títulos, descripciones, robots noindex, og:title/description/url/image (1200x630, og:image:width/height) y twitter card en ambas rutas, canonical.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://sheilyn-xv-invitados.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e928db9a-5fc9-4def-83a1-de2ba544e031).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

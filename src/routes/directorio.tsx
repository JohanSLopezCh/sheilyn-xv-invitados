import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Copy, Eye, Link2, MessageCircle, Search, Share2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { Encabezado } from "@/components/xv/Ornamento";
import {
  LISTA,
  OG_IMAGEN,
  SITIO_URL,
  TOTAL_INVITACIONES,
  TOTAL_PERSONAS,
  composicion,
  linkInvitacion,
  mensajeInvitacion,
  personas,
  todosLosLinks,
  type Invitado,
} from "@/lib/invitados";
import {
  conTimeout,
  escribirLocal,
  guardarRemoto,
  leerLocal,
  leerRemoto,
  subirVarias,
  type Marcas,
} from "@/lib/enviadas";
import { compartirTexto, copiarTexto, enviarWhatsApp, puedeCompartir } from "@/lib/compartir";

const TITULO = "Directorio de invitados · XV años de Sheilyn Sofía";
const DESC = "Envía a cada invitado su invitación personalizada de los XV años de Sheilyn Sofía.";

export const Route = createFileRoute("/directorio")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESC },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESC },
      { property: "og:url", content: SITIO_URL + "/directorio" },
      { property: "og:image", content: OG_IMAGEN },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG_IMAGEN },
    ],
    links: [{ rel: "canonical", href: SITIO_URL + "/directorio" }],
  }),
  component: Directorio,
});

type Filtro = "todas" | "pendientes" | "enviadas";
const sinTildes = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const SUBIDA_HECHA = "sheilyn-xv-enviadas-subida-v1";

function Directorio() {
  const [marcas, setMarcas] = useState<Marcas>({});
  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [compartible, setCompartible] = useState(false);
  const marcasRef = useRef<Marcas>({});

  const aplicar = useCallback((m: Marcas) => {
    marcasRef.current = m;
    setMarcas(m);
    escribirLocal(m);
  }, []);

  const refrescar = useCallback(async () => {
    try {
      const remoto = await conTimeout(leerRemoto());
      aplicar(remoto);
    } catch {
      /* sin conexión: queda la caché local */
    }
  }, [aplicar]);

  useEffect(() => {
    setCompartible(puedeCompartir());
    const local = leerLocal();
    marcasRef.current = local;
    setMarcas(local);
    (async () => {
      try {
        const remoto = await conTimeout(leerRemoto());
        if (!localStorage.getItem(SUBIDA_HECHA)) {
          const faltan: Marcas = {};
          for (const [id, v] of Object.entries(local))
            if (v && !(Number(id) in remoto)) faltan[Number(id)] = true;
          if (Object.keys(faltan).length) {
            await subirVarias(faltan);
            Object.assign(remoto, faltan);
          }
          localStorage.setItem(SUBIDA_HECHA, "1");
        }
        aplicar(remoto);
      } catch {
        /* queda local */
      }
    })();
    const onVis = () => document.visibilityState === "visible" && refrescar();
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("focus", refrescar);
    window.addEventListener("pageshow", refrescar);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("focus", refrescar);
      window.removeEventListener("pageshow", refrescar);
    };
  }, [aplicar, refrescar]);

  const marcar = useCallback(
    async (id: number, v: boolean) => {
      aplicar({ ...marcasRef.current, [id]: v });
      try {
        await conTimeout(guardarRemoto(id, v));
      } catch {
        toast.error("No se pudo guardar en la nube. Se reintentará al volver.");
      }
    },
    [aplicar],
  );

  const enviadas = LISTA.filter((i) => marcas[i.id]).length;

  const visibles = useMemo(() => {
    const q = sinTildes(busqueda);
    return LISTA.filter((i) => {
      if (q && !sinTildes(i.nombre).includes(q)) return false;
      if (filtro === "pendientes") return !marcas[i.id];
      if (filtro === "enviadas") return !!marcas[i.id];
      return true;
    });
  }, [busqueda, filtro, marcas]);

  const copiarTodos = async () => {
    if (await copiarTexto(todosLosLinks())) toast.success("Todos los links copiados");
    else toast.error("No se pudo copiar");
  };

  return (
    <main className="mx-auto max-w-3xl px-4 pt-16 pb-12">
      <Link
        to="/"
        className="fixed top-3 left-3 z-20 inline-flex items-center gap-1 rounded-full border border-gold bg-paper/95 px-4 py-2 text-base font-semibold text-primary shadow-md backdrop-blur"
      >
        <ArrowLeft className="h-4 w-4" /> Inicio
      </Link>

      <section className="marco-tarjeta rounded-3xl px-5 py-8 sm:px-10">
        <Encabezado titulo="Directorio de invitados" />

        <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
          <Contador etiqueta="Invitaciones" valor={String(TOTAL_INVITACIONES)} />
          <Contador etiqueta="Personas" valor={String(TOTAL_PERSONAS)} />
          <Contador etiqueta="Enviadas" valor={`${enviadas}/${TOTAL_INVITACIONES}`} />
        </div>
      </section>

      <div className="sticky top-0 z-10 -mx-4 mt-6 space-y-3 bg-background/90 px-4 py-3 backdrop-blur">
        <label className="relative block">
          <span className="sr-only">Buscar invitado</span>
          <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-gold-deep" />
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar invitado…"
            className="h-12 w-full rounded-full border border-input bg-paper pr-4 pl-11 text-lg outline-hidden focus:ring-2 focus:ring-ring"
          />
        </label>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
          <div className="flex gap-1 rounded-full border border-input bg-paper p-1">
            {(["todas", "pendientes", "enviadas"] as Filtro[]).map((f) => (
              <button
                key={f}
                onClick={() => setFiltro(f)}
                className={`min-w-0 flex-1 rounded-full px-2 py-1.5 text-sm font-semibold capitalize sm:text-base ${
                  filtro === f ? "bg-primary text-primary-foreground" : "text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <button
            onClick={copiarTodos}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold bg-paper px-3 py-2 text-sm font-semibold text-primary"
          >
            <Link2 className="h-4 w-4" /> Copiar todos los links
          </button>
        </div>
      </div>

      <ul className="mt-4 space-y-4">
        {visibles.map((inv) => (
          <TarjetaInvitado
            key={inv.id}
            inv={inv}
            enviada={!!marcas[inv.id]}
            compartible={compartible}
            marcar={marcar}
          />
        ))}
        {visibles.length === 0 && (
          <li className="py-10 text-center text-lg text-muted-foreground">
            No hay invitados con ese filtro.
          </li>
        )}
      </ul>
    </main>
  );
}

function Contador({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="rounded-2xl border border-gold bg-blush/60 px-2 py-3 text-center">
      <div className="font-serif text-2xl font-bold text-primary sm:text-3xl">{valor}</div>
      <div className="text-xs font-semibold tracking-widest text-gold-deep uppercase">{etiqueta}</div>
    </div>
  );
}

function TarjetaInvitado({
  inv,
  enviada,
  compartible,
  marcar,
}: {
  inv: Invitado;
  enviada: boolean;
  compartible: boolean;
  marcar: (id: number, v: boolean) => Promise<void>;
}) {
  const comp = composicion(inv);
  const msg = mensajeInvitacion(inv);

  const copiar = async () => {
    await marcar(inv.id, true);
    if (await copiarTexto(msg)) toast.success(`Invitación de ${inv.nombre} copiada`);
    else toast.error("No se pudo copiar");
  };
  const whatsapp = async () => {
    await marcar(inv.id, true);
    enviarWhatsApp(msg);
  };
  const compartir = async () => {
    await marcar(inv.id, true);
    await compartirTexto(msg);
  };

  return (
    <li
      className={`rounded-2xl border bg-paper p-4 shadow-sm sm:p-5 ${enviada ? "border-lilac" : "border-gold"}`}
    >
      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
        <div className="min-w-0">
          <h3 className="font-serif text-2xl font-bold text-primary sm:text-3xl">{inv.nombre}</h3>
          <p className="text-lg text-foreground">{personas(inv.cupos)}</p>
          {comp && <p className="text-base text-muted-foreground">{comp}</p>}
          {inv.nota && <p className="text-base text-muted-foreground italic">{inv.nota}</p>}
        </div>
        <label
          className={`flex h-fit shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold ${
            enviada ? "border-lilac bg-lilac/40 text-primary" : "border-input text-muted-foreground"
          }`}
        >
          <input
            type="checkbox"
            checked={enviada}
            onChange={(e) => marcar(inv.id, e.target.checked)}
            className="h-5 w-5 accent-primary"
          />
          {enviada ? "✓ Enviada" : "Pendiente"}
        </label>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button onClick={copiar} className="boton-sec">
          <Copy className="h-4 w-4" /> Copiar invitación
        </button>
        <a href={linkInvitacion(inv)} target="_blank" rel="noopener noreferrer" className="boton-sec">
          <Eye className="h-4 w-4" /> Ver invitación
        </a>
        <button
          onClick={whatsapp}
          className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-3 text-base font-semibold text-primary-foreground shadow-sm ${
            compartible ? "" : "col-span-2"
          }`}
        >
          <MessageCircle className="h-4 w-4" /> Enviar por WhatsApp
        </button>
        {compartible && (
          <button onClick={compartir} className="boton-sec">
            <Share2 className="h-4 w-4" /> Compartir
          </button>
        )}
      </div>
    </li>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ClipboardCheck } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";
import { Encabezado } from "@/components/xv/Ornamento";
import { CONFIRMADOR_URL, OG_PORTADA, SITIO_URL } from "@/lib/invitados";

const TITULO = "Sheilyn Sofía · Mis XV años · Sistema de invitaciones";
const DESC = "Sistema de invitaciones de los XV años de Sheilyn Sofía: confirmador de asistencia.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESC },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: TITULO },
      { property: "og:description", content: DESC },
      { property: "og:url", content: SITIO_URL + "/" },
      { property: "og:image", content: OG_PORTADA },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITULO },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: OG_PORTADA },
    ],
    links: [{ rel: "canonical", href: SITIO_URL + "/" }],
  }),
  component: Portada,
});

function inclinar(e: MouseEvent<HTMLDivElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover)").matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
}
function soltar(e: MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.transform = "";
}

function TarjetaLujo({
  numero,
  icono,
  titulo,
  texto,
  extra,
  boton,
}: {
  numero: string;
  icono: ReactNode;
  titulo: string;
  texto: string;
  extra?: ReactNode;
  boton: ReactNode;
}) {
  return (
    <div className="tarjeta-lujo" onMouseMove={inclinar} onMouseLeave={soltar}>
      <div className="relative h-full rounded-[calc(1.25rem-2px)] bg-paper px-6 pt-10 pb-7 text-center">
        <div className="bg-oro absolute -top-0 left-1/2 flex h-12 w-12 -translate-x-1/2 translate-y-[-30%] items-center justify-center rounded-full font-serif text-lg font-bold text-primary shadow-md ring-4 ring-paper">
          {numero}
        </div>
        <div className="mx-auto mt-3 flex h-14 w-14 items-center justify-center rounded-full bg-blush text-primary">
          {icono}
        </div>
        <h2 className="mt-4 font-serif text-2xl font-semibold text-primary sm:text-3xl">
          {titulo}
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-lg leading-snug text-foreground">{texto}</p>
        {extra}
        <div className="mt-6">{boton}</div>
      </div>
    </div>
  );
}

function Portada() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:py-14">
      <section className="marco-tarjeta rounded-3xl px-5 py-10 sm:px-12">
        <Encabezado titulo="Sistema de invitaciones" />

        <div className="mx-auto mt-14 grid max-w-md gap-12">
          <TarjetaLujo
            numero="I"
            icono={<ClipboardCheck className="h-6 w-6" />}
            titulo="Confirmador de asistencia"
            texto="Descubre en tiempo real quién asistirá, cuántas personas los acompañarán y quién aún no ha respondido."
            boton={
              <a
                href={CONFIRMADOR_URL}
                className="bg-oro inline-flex min-h-12 items-center justify-center rounded-full px-8 text-lg font-semibold text-primary shadow-md transition hover:brightness-105"
              >
                Ver confirmaciones
              </a>
            }
          />
        </div>
      </section>
      <footer className="mt-8 text-center text-sm text-muted-foreground">
        Tecnología realizada por Carlos Mario
      </footer>
    </main>
  );
}

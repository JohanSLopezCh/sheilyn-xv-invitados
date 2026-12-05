export const INVITACION_BASE = "https://sheilyn-invitacion-15.lovable.app";
export const SITIO_URL = "https://sheilyn-xv-invitados.lovable.app";
export const CONFIRMADOR_URL = "https://sheilyn-xv-rsvp.lovable.app";
export const OG_PORTADA = SITIO_URL + "/og-portada.jpg";
export const OG_IMAGEN = SITIO_URL + "/og-directorio.jpg";

export const FECHA_TEXTO = "Miércoles 23 de diciembre de 2026 · 8:30 p. m.";
export const LUGAR_TEXTO = "Cll 13b #63-14 · Gloria 2";

export interface Invitado {
  id: number;
  nombre: string;
  cupos: number;
  adultos: number;
  ninos: number;
  adolescentes: number;
  nota?: string;
}

const DATOS = `Guerrero Villa|6|6|0|0|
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
Ana|1|1|0|0|`;

export const LISTA: Invitado[] = DATOS.split("\n").map((linea, i) => {
  const [nombre, cupos, adultos, ninos, adolescentes, nota] = linea.split("|");
  const inv: Invitado = {
    id: i + 1,
    nombre: (nombre ?? "").trim(),
    cupos: Number(cupos),
    adultos: Number(adultos),
    ninos: Number(ninos),
    adolescentes: Number(adolescentes),
  };
  if (nota && nota.trim()) inv.nota = nota.trim();
  return inv;
});

export const TOTAL_INVITACIONES = LISTA.length;
export const TOTAL_PERSONAS = LISTA.reduce((s, i) => s + i.cupos, 0);

export function personas(n: number): string {
  return n === 1 ? "1 persona" : `${n} personas`;
}

export function composicion(inv: Invitado): string {
  const partes: string[] = [];
  if (inv.adultos) partes.push(inv.adultos === 1 ? "1 adulto" : `${inv.adultos} adultos`);
  if (inv.adolescentes)
    partes.push(inv.adolescentes === 1 ? "1 adolescente" : `${inv.adolescentes} adolescentes`);
  if (inv.ninos) partes.push(inv.ninos === 1 ? "1 niño" : `${inv.ninos} niños`);
  // Solo adultos = mismo dato que el cupo: no aporta.
  if (partes.length <= 1 && !inv.ninos && !inv.adolescentes) return "";
  return partes.join(" · ");
}

export function linkInvitacion(inv: Invitado): string {
  const n = encodeURIComponent(inv.nombre).replace(/%20/g, "+").replace(/%2C/g, ",");
  return `${INVITACION_BASE}/?n=${n}&c=${inv.cupos}`;
}

export function mensajeInvitacion(inv: Invitado): string {
  const saludo = inv.cupos === 1 ? "¡Estás invitado(a)" : "¡Están invitados";
  return `✨🦋 *Invitación especial* 🦋✨

Hola *${inv.nombre}* 🤍
${saludo} a celebrar los *XV años de Sheilyn Sofía*!

📅 ${FECHA_TEXTO}
📍 ${LUGAR_TEXTO}
🎟️ Invitación válida para *${personas(inv.cupos)}*

Oprime el link para ver tu invitación:
${linkInvitacion(inv)}`;
}

export function todosLosLinks(): string {
  return LISTA.map((i) => `${i.nombre} (${personas(i.cupos)}): ${linkInvitacion(i)}`).join("\n");
}

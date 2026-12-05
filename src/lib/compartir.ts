export function esCelular(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

export function enviarWhatsApp(msg: string) {
  const url = "https://api.whatsapp.com/send?text=" + encodeURIComponent(msg);
  if (esCelular()) window.location.href = url;
  else window.open(url, "_blank", "noopener");
}

export function puedeCompartir(): boolean {
  return esCelular() && typeof navigator !== "undefined" && typeof navigator.share === "function";
}

export async function compartirTexto(texto: string): Promise<boolean> {
  try {
    await navigator.share({ text: texto });
    return true;
  } catch {
    return false;
  }
}

export async function copiarTexto(texto: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(texto);
      return true;
    }
  } catch {
    /* fallback */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = texto;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

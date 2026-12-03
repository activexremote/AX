/** Abre el chat de Ayuda con un borrador (o una pregunta que se manda sola). */
export function abrirAyuda(opts: { borrador?: string; pregunta?: string } = {}) {
  if (typeof document !== "undefined" && document.fullscreenElement) void document.exitFullscreen().catch(() => {});
  window.dispatchEvent(new CustomEvent("axr:abrir-asistente", { detail: opts }));
}

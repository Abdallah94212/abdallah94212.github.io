/* Bouton « Imprimer » du CV (masqué sans JavaScript par la classe .needs-js). */
export function initPrint() {
  document.querySelectorAll<HTMLButtonElement>("[data-print]").forEach((button) => {
    button.addEventListener("click", () => window.print());
  });
}

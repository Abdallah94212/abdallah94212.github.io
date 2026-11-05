/* Préférences de l'utilisateur, lues sans aucune bibliothèque : le cœur du site
   peut s'en servir sans charger la couche de mouvement. */
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

export const prefersReducedMotion = () => reducedMotionQuery.matches;
export const hasFinePointer = () => finePointerQuery.matches;

/* Le seuil de mise en page des feuilles de style (900 px) : au-dessus, menu
   complet et légende de la maquette sur une ligne. */
export const WIDE_LAYOUT = "(min-width: 901px)";
export const NARROW_LAYOUT = "(max-width: 900px)";

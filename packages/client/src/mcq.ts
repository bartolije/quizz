// Styles des choix MCQ (façon Kahoot) : couleur + forme, indexés par position.
// Réutilisés par le téléphone (boutons) et la TV (grille de choix).
export const CHOICE_STYLES = [
  { bg: 'bg-red-600', solid: 'bg-red-600', shape: '▲', label: 'A' },
  { bg: 'bg-blue-600', solid: 'bg-blue-600', shape: '◆', label: 'B' },
  { bg: 'bg-amber-500', solid: 'bg-amber-500', shape: '●', label: 'C' },
  { bg: 'bg-emerald-600', solid: 'bg-emerald-600', shape: '■', label: 'D' },
  { bg: 'bg-purple-600', solid: 'bg-purple-600', shape: '★', label: 'E' },
  { bg: 'bg-pink-600', solid: 'bg-pink-600', shape: '♥', label: 'F' },
  { bg: 'bg-cyan-600', solid: 'bg-cyan-600', shape: '✚', label: 'G' },
  { bg: 'bg-orange-600', solid: 'bg-orange-600', shape: '⬟', label: 'H' },
] as const

// Un style distinct par choix : au-delà, deux choix auraient la même couleur.
export const MAX_MCQ_CHOICES = CHOICE_STYLES.length
// Jusqu'à 4 choix : grandes tuiles. Au-delà : disposition serrée (tout tient sans scroll).
export const DENSE_FROM = 5

export function choiceStyle(index: number) {
  return CHOICE_STYLES[index % CHOICE_STYLES.length]!
}

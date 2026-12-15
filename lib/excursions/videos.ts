import type { ExcursionId } from "./types";

/**
 * Vidéo d'une excursion.
 * Fichier du site : "/videos/nom.mp4" (déposer le fichier dans public/videos).
 * Lien YouTube : lu avec le lecteur officiel, sans copie du fichier.
 */
export const excursionVideos: Partial<Record<ExcursionId, string>> = {
  ourika: "/videos/preview.mp4",
};

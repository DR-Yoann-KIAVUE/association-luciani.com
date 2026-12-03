// Règle de réservation des cours : ouverture 7 jours avant, à la même heure.
// En place dans l'application pour les cours à partir du 1er janvier 2027.

/** Lien du bouton « Voir le planning ». Le paramètre src=site sert à mesurer l'origine des visites. */
export const LIEN_PLANNING = "https://app.association-luciani.com/member/planning?src=site";

/**
 * Dernier jour d'affichage de l'annonce (inclus, AAAA-MM-JJ, heure de Paris).
 * Après cette date, l'encart disparaît ; la question de la FAQ reste.
 * Le site est pré-rendu : redéployer le lendemain pour retirer l'annonce des pages servies.
 */
export const FIN_ANNONCE = "2027-01-31";

/** Exemple de l'affiche : cours du mardi 5 janvier à 11 h 30, ouvert le mardi 29 décembre à 11 h 30. */
export const EXEMPLE_JOURS = [
  { jour: "mar.", date: "29", mois: "déc." },
  { jour: "mer.", date: "30", mois: "déc." },
  { jour: "jeu.", date: "31", mois: "déc." },
  { jour: "ven.", date: "1", mois: "janv." },
  { jour: "sam.", date: "2", mois: "janv." },
  { jour: "dim.", date: "3", mois: "janv." },
  { jour: "lun.", date: "4", mois: "janv." },
  { jour: "mar.", date: "5", mois: "janv." },
] as const;

export const POINTS_RESERVATION = [
  {
    titre: "Une semaine avant",
    texte: "Le cours du mardi 11 h 30 s'ouvre le mardi d'avant à 11 h 30, sur le site ou dans l'application.",
  },
  {
    titre: "C'est complet ?",
    texte: "Inscrivez-vous sur la liste d'attente : la première place libérée vous revient, et vous êtes prévenu.",
  },
  {
    titre: "Un empêchement ?",
    texte: "Annulez dès que possible : votre place profite à un autre adhérent. Votre coach peut aussi réserver pour vous.",
  },
] as const;

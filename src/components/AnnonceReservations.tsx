import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { aujourdhuiAParis } from "@/config/carteCoeur";
import { EXEMPLE_JOURS, FIN_ANNONCE, LIEN_PLANNING, POINTS_RESERVATION } from "@/config/reservations";

/** Jour d'aperçu demandé par ?apercu=AAAA-MM-JJ, comme pour le bandeau de la Carte Cœur. */
const jourApercu = (): string | null => {
  const apercu = new URLSearchParams(window.location.search).get("apercu");
  return apercu && /^\d{4}-\d{2}-\d{2}$/.test(apercu) ? apercu : null;
};

const useAnnonceVisible = (): boolean => {
  // Premier rendu identique au pré-rendu ; l'aperçu est lu une fois la page chargée.
  const [jour, setJour] = useState(aujourdhuiAParis);
  useEffect(() => {
    const apercu = jourApercu();
    if (apercu) setJour(apercu);
  }, []);
  return jour <= FIN_ANNONCE;
};

const PHRASE =
  "Afin de vous garantir une expérience toujours plus agréable, chaque cours s'ouvre à la réservation une semaine avant, à la même heure. Vos réservations déjà faites restent valables.";

const BoutonPlanning = ({ clair = false }: { clair?: boolean }) => (
  <a
    href={LIEN_PLANNING}
    className={`inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
      clair
        ? "bg-white text-[#A12E3C] hover:bg-[#F7ECEE] focus-visible:ring-white focus-visible:ring-offset-[#A12E3C]"
        : "bg-[#A12E3C] text-white hover:bg-[#8A2733] focus-visible:ring-[#A12E3C]"
    }`}
  >
    Voir le planning
    <ArrowRight className="h-5 w-5" aria-hidden="true" />
  </a>
);

/** La date en grand, comme sur l'affiche. */
const DateEnGrand = ({ compacte = false }: { compacte?: boolean }) => (
  <>
    <span className={`block font-bold tracking-tight ${compacte ? "text-3xl md:text-4xl" : "text-5xl sm:text-6xl md:text-7xl"}`}>
      1<sup className="text-[0.5em] align-[0.55em]">er</sup> janvier 2027,
    </span>
    <span className={`mt-2 block font-normal ${compacte ? "text-xl md:text-2xl" : "text-2xl sm:text-3xl md:text-4xl"}`}>
      vos cours se réservent <strong className="font-bold">7 jours avant.</strong>
    </span>
  </>
);

/** Frise de l'exemple : ouverture le mardi 29 décembre, cours le mardi 5 janvier. */
const Frise = () => (
  <div className="rounded-2xl bg-white p-4 sm:p-6 text-[#161616] shadow-xl">
    <div className="flex items-baseline justify-between text-[0.7rem] font-medium uppercase tracking-[0.18em]">
      <span className="text-[#A12E3C]">Exemple</span>
      <span className="text-[#5E5E5E]">Cours du mardi 11 h 30</span>
    </div>
    <ol className="mt-4 grid grid-cols-8 gap-1 sm:gap-2" aria-label="Ouverture le mardi 29 décembre à 11 h 30 pour le cours du mardi 5 janvier à 11 h 30">
      {EXEMPLE_JOURS.map((j, i) => {
        const ouverture = i === 0;
        const cours = i === EXEMPLE_JOURS.length - 1;
        return (
          <li
            key={`${j.date}-${j.mois}`}
            aria-hidden="true"
            className={`flex flex-col items-center rounded-lg sm:rounded-xl border px-0.5 py-2 sm:py-3 text-center ${
              cours
                ? "border-[#A12E3C] bg-[#A12E3C] text-white"
                : ouverture
                  ? "border-[#A12E3C] bg-[#F7ECEE]"
                  : "border-[#E4E4E4]"
            }`}
          >
            <span className={`text-[0.6rem] sm:text-xs ${cours ? "text-white/85" : "text-[#5E5E5E]"}`}>{j.jour}</span>
            <span className="text-lg sm:text-3xl font-semibold leading-tight">{j.date}</span>
            <span className={`text-[0.6rem] sm:text-xs ${cours ? "text-white/85" : "text-[#5E5E5E]"}`}>{j.mois}</span>
            {(ouverture || cours) && (
              <span className={`mt-1 sm:mt-2 text-[0.6rem] sm:text-sm font-semibold ${cours ? "" : "text-[#A12E3C]"}`}>
                11 h 30
              </span>
            )}
            {(ouverture || cours) && (
              <span className="hidden sm:block text-[0.65rem] leading-tight">{ouverture ? "Ouverture" : "Le cours"}</span>
            )}
          </li>
        );
      })}
    </ol>
    <div className="mt-3 flex items-center gap-2 text-[#A12E3C]" aria-hidden="true">
      <span className="h-px flex-1 bg-[#A12E3C]" />
      <span className="text-sm font-semibold">7 jours</span>
      <span className="h-px flex-1 bg-[#A12E3C]" />
      <ArrowRight className="-ml-2 h-4 w-4" />
    </div>
  </div>
);

/** Annonce complète pour l'accueil : date en grand, frise, phrase, bouton et trois repères. */
export const AnnonceReservations = () => {
  if (!useAnnonceVisible()) return null;

  return (
    <section
      aria-labelledby="annonce-reservations"
      className="font-['Geist',sans-serif] bg-gradient-to-b from-[#A12E3C] to-[#7A1F2B] text-white"
    >
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-white/85">Nouveau · À partir du</p>
          <h2 id="annonce-reservations" className="mt-3 font-['Geist',sans-serif]">
            <DateEnGrand />
          </h2>

          <div className="mt-10">
            <Frise />
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-sm font-semibold text-white/85">Notre gestion des réservations évolue, pour vous</p>
              <p className="mt-2 text-lg md:text-xl leading-relaxed">{PHRASE}</p>
              <p className="mt-3 text-white/85">
                La même règle s'applique à tous les adhérents, abonnement au mois comme à l'année. Merci de votre confiance et de votre fidélité.
              </p>
            </div>
            <BoutonPlanning clair />
          </div>

          <ul className="mt-10 grid gap-6 border-t border-white/25 pt-8 sm:grid-cols-3">
            {POINTS_RESERVATION.map((p) => (
              <li key={p.titre}>
                <p className="font-semibold">{p.titre}</p>
                <p className="mt-1 text-sm text-white/85 leading-relaxed">{p.texte}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/** Encart compact, à placer au-dessus d'un planning. */
export const EncartReservations = () => {
  if (!useAnnonceVisible()) return null;

  return (
    <aside
      aria-label="Nouvelle règle de réservation"
      className="font-['Geist',sans-serif] mx-auto mb-10 max-w-5xl rounded-2xl border border-[#E9D3D7] bg-[#F7ECEE] p-6 md:p-8 text-[#161616]"
    >
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A12E3C]">Nouveau · À partir du</p>
      <div className="mt-2 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="text-[#A12E3C]">
            <DateEnGrand compacte />
          </p>
          <p className="mt-4 text-[#3D3D3D] leading-relaxed">{PHRASE}</p>
        </div>
        <BoutonPlanning />
      </div>
    </aside>
  );
};

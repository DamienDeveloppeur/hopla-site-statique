import Image from "next/image";
import { cn } from "@/lib/design";

/**
 * Capture réelle de l'application, rendue depuis le kit publicitaire
 * (`front-cash-register/pub/build-screens.mjs`) : mêmes maquettes que le flyer,
 * donc fidèles au pixel aux écrans de `components/pos/*`.
 *
 * Fichiers dans `public/app/`, fond transparent, échelle 1x/2x selon l'usage.
 */
const SHOTS = {
  tablette: { src: "/app/caisse-tablette.png", w: 1216, h: 876, alt: "Écran de caisse CashPad sur tablette : grille produits, favoris, panier et boutons Carte / Espèces" },
  especes: { src: "/app/especes-phone.png", w: 438, h: 941, alt: "Paiement en espèces sur téléphone : montant à encaisser, montant reçu, rendu de monnaie et pavé numérique" },
  hopla: { src: "/app/hopla-phone.png", w: 438, h: 941, alt: "Écran Caisse Hopla : commandes client par QR code du jour, statuts et bouton « J'ai traité »" },
  caisse: { src: "/app/caisse-phone.png", w: 438, h: 941, alt: "Écran de caisse CashPad sur téléphone" },
} as const;

export type ShotName = keyof typeof SHOTS;

export function DeviceShot({
  name,
  className,
  priority = false,
  sized = "auto",
}: {
  name: ShotName;
  className?: string;
  priority?: boolean;
  /** `auto` : largeur fluide ; `full` : occupe toute la largeur du conteneur. */
  sized?: "auto" | "full";
}) {
  const shot = SHOTS[name];

  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      width={shot.w}
      height={shot.h}
      priority={priority}
      sizes={sized === "full" ? "(max-width: 768px) 92vw, 1100px" : "(max-width: 768px) 60vw, 440px"}
      className={cn(
        "h-auto select-none",
        sized === "full" ? "w-full" : "w-full max-w-[27rem]",
        className,
      )}
      draggable={false}
    />
  );
}

/** Les trois écrans côte à côte, comme sur le flyer (tablette + deux téléphones). */
export function DeviceTrio({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-center", className)}>
      <div className="w-full max-w-[38rem] sm:flex-[1.6]">
        <DeviceShot name="tablette" sized="full" priority />
      </div>
      <div className="flex items-end justify-center gap-4 sm:flex-1">
        <div className="w-[9.5rem] sm:w-[10.5rem]">
          <DeviceShot name="especes" />
        </div>
        <div className="w-[9.5rem] sm:w-[10.5rem]">
          <DeviceShot name="hopla" />
        </div>
      </div>
    </div>
  );
}

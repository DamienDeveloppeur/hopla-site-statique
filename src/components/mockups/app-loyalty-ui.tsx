import { cn } from "@/lib/design";

/**
 * Maquettes d'interface Hopla-pad — fidélité, marketing, Hopla.
 * Mêmes couleurs que l'application (constants/colors.ts) ; voir CHARTE-GRAPHIQUE.md.
 */

const card = "rounded-[0.75rem] border border-[#D5CEBD] bg-[#F9F3E8]";
const label = "text-[0.4375rem] font-bold tracking-wide text-[#6B5F52] uppercase";

/* -------------------------------------------------------------------------- */
/* QR code stylisé (décoratif)                                                */
/* -------------------------------------------------------------------------- */

const QR = [
  "1111111010111111",
  "1000001011000001",
  "1011101001011101",
  "1011101110011101",
  "1011101001011101",
  "1000001010000001",
  "1111111010101111",
  "0000000011010000",
  "1101011100110110",
  "0010100011001001",
  "1110011010111010",
  "0001100101001101",
  "0000000011100110",
  "1111111001011001",
  "1000001010110110",
  "1011101101001011",
];

export function QrMock({ className, color = "#262218" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 16 16" shapeRendering="crispEdges" role="img" aria-label="QR code" className={cn("block", className)}>
      <rect width="16" height="16" fill="#F9F3E8" />
      {QR.flatMap((row, y) =>
        row.split("").map((c, x) =>
          c === "1" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={color} /> : null,
        ),
      )}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Carte fidélité du client (espace client web)                               */
/* -------------------------------------------------------------------------- */

export function AppLoyaltyCard({
  name = "Camille",
  place = "Café des Arts",
  points = 340,
  goal = 500,
  status = "Habitué",
  className,
}: {
  name?: string;
  place?: string;
  points?: number;
  goal?: number;
  status?: string;
  className?: string;
}) {
  const pct = Math.min(100, Math.round((points / goal) * 100));
  return (
    <div className={cn("overflow-hidden rounded-card border border-[#D5CEBD] bg-[#EDE7DA] shadow-card", className)}>
      <div className="bg-[#1E3D2A] px-4 pt-4 pb-5 text-[#F8F4EE]">
        <p className="text-[0.5625rem] font-semibold opacity-70">{place}</p>
        <p className="mt-0.5 font-display text-[1.125rem] font-extrabold">Bonjour {name}</p>
        <span className="mt-2 inline-block rounded-full bg-[#C27050] px-2.5 py-0.5 text-[0.5625rem] font-bold text-[#F8F4EE]">
          {status}
        </span>
      </div>
      <div className="-mt-3 space-y-2.5 px-3 pb-3">
        <div className={cn(card, "p-3")}>
          <div className="flex items-end justify-between">
            <div>
              <p className={label}>Mon solde</p>
              <p className="font-display text-[1.5rem] leading-none font-extrabold tabular-nums text-[#262218]">
                {points} <span className="text-[0.6875rem] font-bold text-[#6B5F52]">points</span>
              </p>
            </div>
            <QrMock className="size-14 rounded-md" />
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E6DFCF]">
            <span className="block h-full rounded-full bg-[#C27050]" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1.5 text-[0.5625rem] font-medium text-[#6B5F52]">
            Plus que <b className="text-[#262218]">{goal - points} points</b> avant votre prochain café offert
          </p>
        </div>
        <div className={cn(card, "divide-y divide-[#D5CEBD]")}>
          {[
            ["Café offert", "150 pts", true],
            ["−2 € sur le déjeuner", "300 pts", true],
            ["Dessert du jour offert", "500 pts", false],
          ].map(([name, cost, ok]) => (
            <div key={String(name)} className="flex items-center justify-between px-3 py-2">
              <span className="text-[0.625rem] font-semibold text-[#262218]">{name}</span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[0.5rem] font-bold",
                  ok ? "bg-[#1E3D2A] text-[#F8F4EE]" : "bg-[#E6DFCF] text-[#6B5F52]",
                )}
              >
                {ok ? "Disponible" : cost}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Carte de tampons                                                           */
/* -------------------------------------------------------------------------- */

export function AppStampCard({
  total = 10,
  filled = 7,
  title = "10 cafés, le 11ᵉ offert",
  className,
}: {
  total?: number;
  filled?: number;
  title?: string;
  className?: string;
}) {
  return (
    <div className={cn(card, "p-3", className)}>
      <p className={label}>Compteur d'achats</p>
      <p className="mt-0.5 text-[0.75rem] font-extrabold text-[#262218]">{title}</p>
      <div className="mt-2 grid grid-cols-5 gap-1.5 px-1">
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={cn(
              "mx-auto grid size-7 place-items-center rounded-full border text-[0.5rem] font-bold",
              i < filled
                ? "border-[#1E3D2A] bg-[#1E3D2A] text-[#F8F4EE]"
                : "border-dashed border-[#D5CEBD] bg-[#F8F4EE] text-[#B3A999]",
            )}
          >
            {i < filled ? "✓" : i + 1}
          </span>
        ))}
      </div>
      <p className="mt-2 text-[0.5625rem] font-semibold text-[#C27050]">
        Encore {total - filled} cafés avant le coupon
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Identification du client en caisse                                         */
/* -------------------------------------------------------------------------- */

export function AppLoyaltyLookup({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-card border border-[#D5CEBD] bg-[#EDE7DA] shadow-card", className)}>
      <div className="flex items-center justify-between bg-[#1E3D2A] px-3 py-2 text-[#F8F4EE]">
        <span className="text-[0.6875rem] font-bold">Fidélité</span>
        <span className="rounded-full bg-[#F8F4EE]/15 px-2 py-0.5 text-[0.5rem] font-bold">Carte digitale</span>
      </div>
      <div className="space-y-2 p-3">
        <div className={cn(card, "px-3 py-2")}>
          <p className={label}>4 derniers chiffres du téléphone</p>
          <p className="mt-0.5 font-display text-[1rem] font-extrabold tracking-[0.3em] text-[#262218]">• • 4 2 1 7</p>
        </div>
        <div className={cn(card, "flex items-center gap-2.5 p-2.5")}>
          <span className="grid size-9 place-items-center rounded-full bg-[#1E3D2A] text-[0.6875rem] font-extrabold text-[#F8F4EE]">
            CL
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.6875rem] font-extrabold text-[#262218]">Camille L.</p>
            <p className="text-[0.5rem] font-semibold text-[#6B5F52]">Habitué · 340 points · 12 visites</p>
          </div>
        </div>
        <div className="rounded-[0.75rem] border border-[#C27050]/40 bg-[#FAEFE9] px-3 py-2">
          <p className={label}>Récompense disponible</p>
          <div className="mt-1 flex items-center justify-between">
            <span className="text-[0.6875rem] font-bold text-[#262218]">Café offert</span>
            <span className="rounded-full bg-[#1E3D2A] px-2.5 py-1 text-[0.5rem] font-bold text-[#F8F4EE]">Appliquer</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Campagne marketing                                                         */
/* -------------------------------------------------------------------------- */

export function AppCampaignWizard({ step = 3, className }: { step?: number; className?: string }) {
  const steps = ["Canal", "Audience", "Message", "Envoi"];
  return (
    <div className={cn("overflow-hidden rounded-card border border-[#D5CEBD] bg-[#EDE7DA] shadow-card", className)}>
      <div className="flex items-center justify-between bg-[#1E3D2A] px-3 py-2 text-[#F8F4EE]">
        <span className="text-[0.6875rem] font-bold">Nouvelle campagne</span>
        <span className="text-[0.5rem] font-semibold opacity-70">Étape {step} / 4</span>
      </div>
      <div className="space-y-2 p-3">
        <div className="flex gap-1">
          {steps.map((s, i) => (
            <span
              key={s}
              className={cn(
                "flex-1 rounded-full py-1 text-center text-[0.4375rem] font-bold",
                i + 1 <= step ? "bg-[#1E3D2A] text-[#F8F4EE]" : "bg-[#E6DFCF] text-[#6B5F52]",
              )}
            >
              {s}
            </span>
          ))}
        </div>
        <div className={cn(card, "p-2.5")}>
          <p className={label}>Message · SMS</p>
          <p className="mt-1 text-[0.625rem] leading-snug text-[#262218]">
            Bonjour <b className="text-[#C27050]">{"{prenom}"}</b>, il y a longtemps ! Passez nous voir avant le{" "}
            <b className="text-[#C27050]">{"{fin_offre}"}</b> : <b className="text-[#C27050]">{"{offre}"}</b> vous attend
            chez Café des Arts. STOP au 36XXX
          </p>
          <div className="mt-1.5 flex items-center justify-between text-[0.4375rem] font-semibold text-[#6B5F52]">
            <span>148 / 160 caractères · 1 SMS</span>
            <span className="text-[#1B7A43]">GSM-7 ✓</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            ["Audience", "184"],
            ["Coupon", "−20 %"],
            ["Validité", "14 j"],
          ].map(([l, v]) => (
            <div key={l} className={cn(card, "px-2 py-1.5")}>
              <p className={label}>{l}</p>
              <p className="text-[0.8125rem] font-extrabold tabular-nums text-[#262218]">{v}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-1.5">
          <span className="flex-1 rounded-full border border-[#D5CEBD] bg-[#F9F3E8] py-1.5 text-center text-[0.5625rem] font-bold text-[#262218]">
            Envoyer un test
          </span>
          <span className="flex-1 rounded-full bg-[#1E3D2A] py-1.5 text-center text-[0.5625rem] font-bold text-[#F8F4EE]">
            Programmer
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Rapport de campagne                                                        */
/* -------------------------------------------------------------------------- */

export function AppCampaignReport({ className }: { className?: string }) {
  const funnel = [
    ["Clients visés", 184, 100],
    ["Messages envoyés", 181, 98],
    ["Coupons utilisés", 47, 26],
  ] as const;
  return (
    <div className={cn(card, "p-3", className)}>
      <div className="flex items-center justify-between">
        <p className="text-[0.6875rem] font-extrabold text-[#262218]">Relance « On vous a manqué »</p>
        <span className="rounded-full bg-[#D9E5DC] px-2 py-0.5 text-[0.4375rem] font-bold text-[#1E3D2A]">Terminée</span>
      </div>
      <div className="mt-2.5 space-y-1.5">
        {funnel.map(([l, v, pct]) => (
          <div key={l}>
            <div className="flex justify-between text-[0.5rem] font-semibold text-[#6B5F52]">
              <span>{l}</span>
              <span className="tabular-nums text-[#262218]">{v}</span>
            </div>
            <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-[#E6DFCF]">
              <span className="block h-full rounded-full bg-[#1E3D2A]" style={{ width: `${pct}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        <div className="rounded-[0.625rem] bg-[#1E3D2A] px-2.5 py-2 text-[#F8F4EE]">
          <p className="text-[0.4375rem] font-bold tracking-wide uppercase opacity-70">CA généré</p>
          <p className="font-display text-[1.125rem] font-extrabold tabular-nums">1 284 €</p>
        </div>
        <div className="rounded-[0.625rem] border border-[#D5CEBD] bg-[#F8F4EE] px-2.5 py-2">
          <p className={label}>Désinscrits</p>
          <p className="font-display text-[1.125rem] font-extrabold tabular-nums text-[#262218]">2</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Relances automatiques                                                       */
/* -------------------------------------------------------------------------- */

export function AppAutomations({ className }: { className?: string }) {
  const rows = [
    ["Bienvenue", "À l'inscription · SMS", "Coupon −10 %", true],
    ["Anniversaire", "3 jours avant · SMS + e-mail", "Dessert offert", true],
    ["Clients inactifs", "Après 45 jours · SMS", "Café offert", true],
    ["Fin de statut", "À l'approche de l'expiration", "—", false],
  ] as const;
  return (
    <div className={cn(card, "divide-y divide-[#D5CEBD]", className)}>
      {rows.map(([n, when, offer, on]) => (
        <div key={n} className="flex items-center gap-2.5 px-3 py-2.5">
          <span className={cn("h-4 w-7 shrink-0 rounded-full p-0.5", on ? "bg-[#1E3D2A]" : "bg-[#D5CEBD]")}>
            <span className={cn("block size-3 rounded-full bg-[#F8F4EE] transition-transform", on && "translate-x-3")} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[0.6875rem] font-extrabold text-[#262218]">{n}</p>
            <p className="truncate text-[0.5rem] font-medium text-[#6B5F52]">{when}</p>
          </div>
          <span className="shrink-0 rounded-full bg-[#FAEFE9] px-2 py-0.5 text-[0.4375rem] font-bold text-[#9A4F31]">
            {offer}
          </span>
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Statuts / paliers                                                          */
/* -------------------------------------------------------------------------- */

export function AppTiers({ className }: { className?: string }) {
  const tiers = [
    ["Découverte", "0 pt", "×1", "bg-[#E6DFCF] text-[#6B5F52]"],
    ["Habitué", "300 pts", "×1,25", "bg-[#D9E5DC] text-[#1E3D2A]"],
    ["Fidèle", "800 pts", "×1,5", "bg-[#2F5A40] text-[#F8F4EE]"],
    ["Ambassadeur", "1 500 pts", "×2", "bg-[#C27050] text-[#F8F4EE]"],
  ];
  return (
    <div className={cn(card, "p-3", className)}>
      <p className={label}>Statuts · 12 mois glissants</p>
      <div className="mt-2 space-y-1.5">
        {tiers.map(([n, seuil, mult, cls]) => (
          <div key={n} className="flex items-center gap-2">
            <span className={cn("w-[4.5rem] rounded-full py-1 text-center text-[0.5rem] font-bold", cls)}>{n}</span>
            <span className="flex-1 text-[0.5625rem] font-medium text-[#6B5F52]">dès {seuil}</span>
            <span className="text-[0.625rem] font-extrabold tabular-nums text-[#262218]">{mult}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Statistiques de fidélité                                                   */
/* -------------------------------------------------------------------------- */

export function AppSegments({ className }: { className?: string }) {
  const rows = [
    ["Champions", 38, "bg-[#1E3D2A]"],
    ["Fidèles", 74, "bg-[#2F5A40]"],
    ["Prometteurs", 52, "bg-[#7FA58C]"],
    ["À réveiller", 41, "bg-[#C27050]"],
    ["Perdus", 23, "bg-[#D5CEBD]"],
  ] as const;
  const max = 74;
  return (
    <div className={cn(card, "p-3", className)}>
      <p className={label}>Segments RFM</p>
      <div className="mt-2 space-y-1.5">
        {rows.map(([n, v, c]) => (
          <div key={n} className="flex items-center gap-2">
            <span className="w-[4rem] text-[0.5rem] font-semibold text-[#262218]">{n}</span>
            <span className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#E6DFCF]">
              <span className={cn("block h-full rounded-full", c)} style={{ width: `${(v / max) * 100}%` }} />
            </span>
            <span className="w-5 text-right text-[0.5rem] font-bold tabular-nums text-[#262218]">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppHeatmap({ className }: { className?: string }) {
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  const slots = ["Matin", "Midi", "Après-midi", "Soir"];
  const data = [
    [2, 3, 3, 3, 4, 4, 1],
    [4, 5, 5, 5, 5, 4, 2],
    [2, 2, 3, 2, 3, 4, 3],
    [1, 2, 2, 3, 5, 5, 2],
  ];
  const tint = ["#F9F3E8", "#F3DDD1", "#E8BFA9", "#D79A7C", "#C27050", "#9A4F31"];
  return (
    <div className={cn(card, "p-3", className)}>
      <p className={label}>Visites des membres · jour × créneau</p>
      <div className="mt-2 space-y-1">
        <div className="grid grid-cols-[3.25rem_repeat(7,1fr)] gap-1 text-center text-[0.4375rem] font-bold text-[#6B5F52]">
          <span />
          {days.map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        {slots.map((s, r) => (
          <div key={s} className="grid grid-cols-[3.25rem_repeat(7,1fr)] items-center gap-1">
            <span className="text-[0.4375rem] font-semibold text-[#6B5F52]">{s}</span>
            {data[r].map((v, c) => (
              <span key={c} className="h-3.5 rounded-[0.25rem]" style={{ background: tint[v] }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppRetention({ className }: { className?: string }) {
  const rows = [
    ["Juin", "100", "46", "38", "31"],
    ["Juillet", "100", "49", "40", "34"],
    ["Août", "100", "44", "35", "—"],
    ["Septembre", "100", "51", "—", "—"],
  ];
  const tint = (v: string) => {
    const n = Number(v);
    if (Number.isNaN(n)) return { background: "transparent", color: "#B3A999" };
    const a = 0.12 + (n / 100) * 0.88;
    return { background: `rgba(30,61,42,${a})`, color: n > 40 ? "#F8F4EE" : "#262218" };
  };
  return (
    <div className={cn(card, "p-3", className)}>
      <p className={label}>Cohortes · part encore active (%)</p>
      <div className="mt-2 space-y-1">
        <div className="grid grid-cols-[3.5rem_repeat(4,1fr)] gap-1 text-center text-[0.4375rem] font-bold text-[#6B5F52]">
          <span />
          {["M0", "M+1", "M+2", "M+3"].map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        {rows.map(([m, ...vals]) => (
          <div key={m} className="grid grid-cols-[3.5rem_repeat(4,1fr)] items-center gap-1">
            <span className="text-[0.4375rem] font-semibold text-[#6B5F52]">{m}</span>
            {vals.map((v, i) => (
              <span
                key={i}
                style={tint(v)}
                className="rounded-[0.25rem] py-1 text-center text-[0.5rem] font-bold tabular-nums"
              >
                {v}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppInsights({ className }: { className?: string }) {
  const items = [
    "12 membres n'ont pas été vus depuis plus de 3 semaines : une relance est prête.",
    "Les membres dépensent 31 % de plus par ticket que les clients sans carte.",
    "Café + viennoiserie : associés sur 42 % des tickets du matin.",
  ];
  return (
    <div className={cn("rounded-[0.75rem] border border-[#C27050]/35 bg-[#FAEFE9] p-3", className)}>
      <p className={cn(label, "text-[#9A4F31]")}>À retenir</p>
      <ul className="mt-1.5 space-y-1.5">
        {items.map((t) => (
          <li key={t} className="flex gap-1.5 text-[0.5625rem] leading-snug font-medium text-[#262218]">
            <span className="mt-[0.2rem] size-1.5 shrink-0 rounded-full bg-[#C27050]" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Fiche client & avis                                                        */
/* -------------------------------------------------------------------------- */

export function AppProfileQuestions({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-card border border-[#D5CEBD] bg-[#EDE7DA] shadow-card", className)}>
      <div className="bg-[#1E3D2A] px-4 py-2.5 text-[#F8F4EE]">
        <p className="text-[0.6875rem] font-bold">Pour mieux vous connaître</p>
        <p className="text-[0.5rem] opacity-70">Facultatif · vous pouvez modifier vos réponses à tout moment</p>
      </div>
      <div className="space-y-2 p-3">
        <div className={cn(card, "p-2.5")}>
          <p className="text-[0.625rem] font-bold text-[#262218]">Votre boisson préférée ?</p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {["Espresso", "Allongé", "Thé", "Chocolat"].map((o, i) => (
              <span
                key={o}
                className={cn(
                  "rounded-full border px-2 py-0.5 text-[0.5rem] font-bold",
                  i === 0
                    ? "border-[#1E3D2A] bg-[#1E3D2A] text-[#F8F4EE]"
                    : "border-[#D5CEBD] bg-[#F8F4EE] text-[#6B5F52]",
                )}
              >
                {o}
              </span>
            ))}
          </div>
        </div>
        <div className={cn(card, "flex items-center justify-between p-2.5")}>
          <p className="text-[0.625rem] font-bold text-[#262218]">Venez-vous plutôt en terrasse ?</p>
          <span className="flex gap-1">
            <span className="rounded-full bg-[#1E3D2A] px-2 py-0.5 text-[0.5rem] font-bold text-[#F8F4EE]">Oui</span>
            <span className="rounded-full border border-[#D5CEBD] px-2 py-0.5 text-[0.5rem] font-bold text-[#6B5F52]">
              Non
            </span>
          </span>
        </div>
        <div className="flex items-start gap-2 rounded-[0.75rem] bg-[#F8F4EE] p-2.5">
          <span className="mt-0.5 size-3 shrink-0 rounded-[0.2rem] bg-[#1E3D2A]" />
          <p className="text-[0.5rem] leading-snug font-medium text-[#6B5F52]">
            J'accepte de recevoir les offres de l'établissement par SMS. Je peux me désinscrire à tout moment.
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Hopla : commande par QR                                                    */
/* -------------------------------------------------------------------------- */

export function AppHoplaOrder({ className }: { className?: string }) {
  const lines: [number, string, string][] = [
    [2, "Espresso", "7,00 €"],
    [1, "Croque-monsieur", "9,50 €"],
    [1, "Jus d'orange", "4,50 €"],
  ];
  return (
    <div className={cn("overflow-hidden rounded-card border border-[#D5CEBD] bg-[#EDE7DA] shadow-card", className)}>
      <div className="flex items-center justify-between bg-[#C27050] px-4 py-3 text-[#F8F4EE]">
        <div>
          <p className="font-display text-[1rem] font-extrabold">Hopla</p>
          <p className="text-[0.5rem] font-semibold opacity-85">Café des Arts · Table 4</p>
        </div>
        <span className="rounded-full bg-[#F8F4EE]/20 px-2 py-0.5 text-[0.5rem] font-bold">Panier · 4</span>
      </div>
      <div className="space-y-2 p-3">
        <div className={cn(card, "divide-y divide-[#D5CEBD]")}>
          {lines.map(([q, n, p]) => (
            <div key={n} className="flex items-center justify-between px-3 py-2 text-[0.625rem]">
              <span className="font-semibold text-[#262218]">
                <b className="mr-1.5 text-[#C27050]">{q}×</b>
                {n}
              </span>
              <span className="font-bold tabular-nums text-[#262218]">{p}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between px-1 text-[0.75rem]">
          <span className="font-bold text-[#6B5F52]">Total</span>
          <span className="font-display text-[1rem] font-extrabold tabular-nums text-[#262218]">21,00 €</span>
        </div>
        <span className="block rounded-full bg-[#1E3D2A] py-2 text-center text-[0.6875rem] font-bold text-[#F8F4EE]">
          Payer avec ma carte
        </span>
        <p className="text-center text-[0.4375rem] font-medium text-[#6B5F52]">
          Paiement sécurisé · ticket envoyé par e-mail si vous le souhaitez
        </p>
      </div>
    </div>
  );
}

export function AppQrSheet({
  title = "Scannez, commandez, payez",
  subtitle = "Table 4",
  className,
}: {
  title?: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-card border border-[#D5CEBD] bg-[#F9F3E8] p-4 text-center shadow-card",
        className,
      )}
    >
      <p className="font-display text-[0.9375rem] font-extrabold text-[#262218]">{title}</p>
      <QrMock className="mt-2.5 size-28 rounded-lg border-4 border-[#F9F3E8]" color="#1E3D2A" />
      <span className="mt-2.5 rounded-full bg-[#C27050] px-3 py-1 text-[0.625rem] font-bold text-[#F8F4EE]">
        {subtitle}
      </span>
      <p className="mt-2 text-[0.5rem] font-medium text-[#6B5F52]">Ouvrez l'appareil photo de votre téléphone</p>
    </div>
  );
}

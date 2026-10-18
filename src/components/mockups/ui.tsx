import { cn } from "@/lib/design";
import { Check, Card, Wifi, Shield, Users, Receipt } from "@/components/primitives/icons";
import { ProgressBar } from "./parts";

/* ============================================================================
   UI DU PRODUIT
   Reconstitutions fidèles des écrans de Caisséo, réutilisées dans le hero
   et dans les sections. 100 % JSX : aucun asset externe nécessaire.
   ========================================================================== */

/** Panier en cours, avec sous-total et TVA. */
export function OrderTicket({
  items,
  total,
  tax,
  cover = 2,
  className,
}: {
  items: { name: string; qty: number; price: string }[];
  total: string;
  tax: string;
  cover?: number;
  className?: string;
}) {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="grid size-6 place-items-center rounded-md bg-ink-900 text-[0.625rem] font-bold text-white">
            T4
          </span>
          <span className="text-[0.8125rem] font-bold text-ink-900">Table 4</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-ink-400">
          <Users className="size-3.5" />
          {cover} couverts
        </span>
      </div>

      <ul className="divide-y divide-line">
        {items.map((item) => (
          <li key={item.name} className="flex items-center gap-3 px-4 py-2.5">
            <span className="grid size-6 shrink-0 place-items-center rounded-md bg-lilac-50 text-[0.6875rem] font-bold text-lilac-400">
              {item.qty}
            </span>
            <span className="min-w-0 flex-1 truncate text-[0.8125rem] font-medium text-ink-700">
              {item.name}
            </span>
            <span className="text-[0.8125rem] font-semibold tabular-nums text-ink-900">
              {item.price}
            </span>
          </li>
        ))}
      </ul>

      <div className="space-y-1.5 border-t border-line px-4 py-3">
        <div className="flex items-center justify-between text-[0.75rem] text-ink-500">
          <span>TVA 10 %</span>
          <span className="tabular-nums">{tax}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[0.8125rem] font-semibold text-ink-900">Total</span>
          <span className="font-display text-lg font-extrabold tabular-nums text-ink-900">
            {total}
          </span>
        </div>
      </div>
    </div>
  );
}

/** Grille de produits du logiciel de caisse. */
export function ProductGrid({
  products,
  className,
}: {
  products: { name: string; price: string; tone: string; emoji: string }[];
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-3 gap-2", className)}>
      {products.map((p) => (
        <div
          key={p.name}
          className={cn(
            "flex flex-col justify-between rounded-tile p-2.5 ring-1 ring-white/70 ring-inset",
            "transition-transform duration-300 ease-out hover:-translate-y-0.5",
            p.tone,
          )}
        >
          <span className="text-lg leading-none">{p.emoji}</span>
          <div className="mt-2">
            <p className="truncate text-[0.625rem] font-bold text-ink-900">{p.name}</p>
            <p className="text-[0.625rem] font-semibold tabular-nums text-ink-500">{p.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Confirmation d'encaissement. */
export function PaymentSuccess({
  amount,
  method = "Sans contact",
  className,
}: {
  amount: string;
  method?: string;
  className?: string;
}) {
  return (
    <div className={cn("glass-strong flex items-center gap-3 rounded-tile p-3", className)}>
      <span className="grid size-9 shrink-0 place-items-center rounded-[0.75rem] bg-mint-100 text-mint-400">
        <Check className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[0.6875rem] font-medium text-ink-400">Encaissé · {method}</p>
        <p className="font-display text-sm font-extrabold tabular-nums text-ink-900">{amount}</p>
      </div>
      <span className="ml-auto rounded-pill bg-mint-50 px-2 py-0.5 text-[0.625rem] font-bold text-mint-400 ring-1 ring-mint-200/70 ring-inset">
        OK
      </span>
    </div>
  );
}

/** Carte de statistique du tableau de bord. */
export function StatCard({
  label,
  value,
  delta,
  progress,
  tone = "bg-linear-to-br from-blush-50 to-lilac-50",
  className,
}: {
  label: string;
  value: string;
  delta?: string;
  progress?: number;
  tone?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-tile border border-line bg-white/80 p-4 backdrop-blur-sm",
        className,
      )}
    >
      <p className="text-[0.6875rem] font-semibold tracking-wide text-ink-400 uppercase">
        {label}
      </p>
      <p className="font-display mt-1 text-2xl font-extrabold tabular-nums text-ink-900">
        {value}
      </p>
      {typeof progress === "number" ? (
        <ProgressBar value={progress} className={cn("mt-3", tone)} />
      ) : null}
      {delta ? (
        <p className="mt-2 inline-flex items-center gap-1 text-[0.6875rem] font-semibold text-mint-400">
          <span aria-hidden>▲</span>
          {delta}
        </p>
      ) : null}
    </div>
  );
}

/** Histogramme du chiffre d'affaires — 12 barres comme les douze derniers jours. */
export function RevenueChart({
  values,
  className,
}: {
  values: number[];
  className?: string;
}) {
  const max = Math.max(...values, 1);

  return (
    <div className={cn("flex h-28 items-end gap-1.5", className)}>
      {values.map((v, i) => (
        <span
          key={i}
          style={{ height: `${Math.round((v / max) * 100)}%` }}
          className={cn(
            "flex-1 rounded-t-[0.375rem] rounded-b-[0.125rem]",
            i === values.length - 2
              ? "bg-[linear-gradient(180deg,#ab7fe4,#e58cbe)]"
              : "bg-lilac-100",
          )}
        />
      ))}
    </div>
  );
}

/** Bandeau d'arguments courts (« conforme NF525 », « sans internet »…). */
export function TrustStrip({
  items,
  className,
}: {
  items: { label: string; icon: "shield" | "wifi" | "card" | "receipt" }[];
  className?: string;
}) {
  const map = { shield: Shield, wifi: Wifi, card: Card, receipt: Receipt };

  return (
    <ul className={cn("flex flex-wrap items-center gap-x-6 gap-y-3", className)}>
      {items.map((item) => {
        const Icon = map[item.icon];
        return (
          <li key={item.label} className="inline-flex items-center gap-2 text-[0.8125rem] text-ink-500">
            <Icon className="size-4 text-lilac-400" />
            <span className="font-medium">{item.label}</span>
          </li>
        );
      })}
    </ul>
  );
}

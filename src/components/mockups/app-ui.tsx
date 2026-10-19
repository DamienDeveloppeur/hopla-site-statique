import { cn } from "@/lib/design";

/* ============================================================================
   MAQUETTES DE L'APPLICATION POS
   Reproduction fidèle des écrans de `front-cash-register` (React Native),
   avec les couleurs réelles du produit : sable #EDE7DA, crème #F9F3E8,
   vert bistro #1E3D2A, terracotta #C27050, encre #262218.
   Le site garde son propre design system : ces maquettes sont des « captures »
   stylisées, posées dans des cadres en verre dépoli du site.
   ========================================================================== */

/* --------------------------------------------------------------------------
   Cadre d'écran
   -------------------------------------------------------------------------- */

export function AppScreen({
  children,
  className,
  title,
  subtitle,
  theme = "foret",
  status = "online",
  /** Onglet actif de la barre inférieure (mobile). */
  tab,
  compact = false,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
  theme?: "foret" | "marine" | "bordeaux" | "ardoise" | "cafe" | "nuit";
  status?: "online" | "local";
  tab?: string;
  compact?: boolean;
}) {
  const themes = {
    foret: { primary: "bg-[#1E3D2A]", text: "text-[#1E3D2A]" },
    marine: { primary: "bg-[#1B3D6B]", text: "text-[#1B3D6B]" },
    bordeaux: { primary: "bg-[#6B1A2A]", text: "text-[#6B1A2A]" },
    ardoise: { primary: "bg-[#2D3748]", text: "text-[#2D3748]" },
    cafe: { primary: "bg-[#4A2C1A]", text: "text-[#4A2C1A]" },
    nuit: { primary: "bg-[#2D1A4A]", text: "text-[#2D1A4A]" },
  }[theme];

  return (
    <div
      className={cn(
        "overflow-hidden rounded-card border border-[#D5CEBD]/80 bg-[#EDE7DA] shadow-card",
        className,
      )}
    >
      {title ? (
        <div className="flex items-center gap-3 border-b border-[#D5CEBD]/70 bg-[#F9F3E8] px-4 py-3">
          <span className={cn("grid size-8 shrink-0 place-items-center rounded-[0.625rem] text-[0.6875rem] font-bold text-[#F8F4EE]", themes.primary)}>
            {title.slice(0, 2).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[0.8125rem] font-bold text-[#262218]">{title}</p>
            {subtitle ? (
              <p className="truncate text-[0.625rem] font-medium text-[#6B5F52]">{subtitle}</p>
            ) : null}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-pill bg-[#E6DFCF] px-2.5 py-1 text-[0.625rem] font-bold text-[#6B5F52]">
            <span
              className={cn(
                "size-1.5 rounded-full",
                status === "online" ? "bg-[#27ae60]" : "bg-[#e74c3c]",
              )}
            />
            {status === "online" ? "En ligne" : "Local"}
          </span>
        </div>
      ) : null}

      <div className={cn(compact ? "p-3" : "p-4")}>{children}</div>

      {tab ? (
        <div className="flex items-center justify-around border-t border-[#D5CEBD]/70 bg-[#E6DFCF]/70 px-3 py-2">
          {["Caisse", "Tables", "Stocks", "Bilan"].map((label) => (
            <span
              key={label}
              className={cn(
                "text-[0.625rem] font-bold",
                label === tab ? themes.text : "text-[#6B5F52]/60",
              )}
            >
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Catalogue : onglets de catégories + grille de produits
   -------------------------------------------------------------------------- */

export type AppProduct = {
  name: string;
  price: string;
  /** Emoji affiché dans les favoris et l'administration (absent de la grille de vente). */
  emoji?: string;
  /** Pastille affichée sur la carte produit. */
  badge?: string;
};

export function AppCategoryTabs({
  items,
  active = 0,
  className,
  icons,
}: {
  items: string[];
  active?: number;
  className?: string;
  icons?: string[];
}) {
  return (
    <div className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item, i) => (
        <span
          key={item}
          className={cn(
            "inline-flex items-center gap-1 rounded-[0.625rem] px-2.5 py-1.5 text-[0.625rem] font-bold tracking-wide uppercase transition-colors",
            i === active
              ? "border border-[#D5CEBD] bg-[#EDE7DA] text-[#1E3D2A]"
              : "text-[#6B5F52]/70",
          )}
        >
          {icons?.[i] ? <span className="text-[0.75rem] leading-none">{icons[i]}</span> : null}
          {item}
        </span>
      ))}
    </div>
  );
}

/**
 * Grille de produits de l'écran de caisse : le produit réel n'affiche
 * ni emoji ni badge dans la grille de vente — uniquement le nom et le prix.
 */
export function AppProductGrid({
  products,
  columns = 3,
  className,
}: {
  products: AppProduct[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  const cols = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" }[columns];

  return (
    <div className={cn("grid gap-2", cols, className)}>
      {products.map((product) => (
        <div
          key={product.name}
          className={cn(
            "flex min-h-[4.5rem] flex-col items-center justify-center gap-1 rounded-[1rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2.5 py-3 text-center",
            "transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:border-[#1E3D2A]/30",
          )}
        >
          {product.emoji ? (
            <span className="text-base leading-none">{product.emoji}</span>
          ) : null}
          <span className="text-[0.75rem] leading-tight font-bold text-[#262218]">
            {product.name}
          </span>
          <span className="text-[0.8125rem] font-extrabold text-[#C27050]">{product.price}</span>
        </div>
      ))}
    </div>
  );
}

/** Bandeau « Favoris » — cartes larges 148 px, nom 16 px, prix 17 px terracotta. */
export function AppFavorites({ products }: { products: AppProduct[] }) {
  return (
    <div className="flex gap-2 overflow-hidden">
      {products.map((product) => (
        <div
          key={product.name}
          className="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-[0.875rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2 py-2.5 text-center"
        >
          {product.emoji ? <span className="text-sm leading-none">{product.emoji}</span> : null}
          <span className="truncate text-[0.625rem] font-bold text-[#262218]">{product.name}</span>
          <span className="text-[0.6875rem] font-extrabold text-[#C27050]">{product.price}</span>
        </div>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Panier / addition
   -------------------------------------------------------------------------- */

export type AppCartLine = {
  qty: number;
  name: string;
  price: string;
  /** Unités offertes (fonction « offert » du produit). */
  offered?: number;
  struck?: string;
};

export function AppCart({
  lines,
  subtotal,
  total,
  discount,
  className,
  title = "Commande",
  payActions = true,
}: {
  lines: AppCartLine[];
  subtotal?: string;
  total: string;
  discount?: { type: "€" | "%"; value: string };
  className?: string;
  title?: string;
  payActions?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-card border border-[#D5CEBD] bg-[#F9F3E8]",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-[#D5CEBD]/70 px-3.5 py-2.5">
        <div>
          <p className="text-[0.8125rem] font-extrabold text-[#262218]">{title}</p>
          <p className="text-[0.5625rem] font-semibold tracking-[0.08em] text-[#6B5F52]/70 uppercase">
            {lines.reduce((n, l) => n + l.qty, 0)} article
            {lines.reduce((n, l) => n + l.qty, 0) > 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-1">
          {discount ? (
            <span className="inline-flex items-center gap-1 rounded-pill border border-[#1E3D2A]/25 bg-[#1E3D2A]/8 px-2 py-1 text-[0.5rem] font-bold text-[#1E3D2A]">
              REMISE {discount.type === "%" ? `${discount.value} %` : `${discount.value} €`}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-pill border border-[#1E3D2A]/20 px-2 py-1 text-[0.5rem] font-bold text-[#1E3D2A]">
              🏷 REMISE
            </span>
          )}
          <span className="inline-flex items-center rounded-pill border border-[#C27050]/35 bg-[#C27050]/8 px-2 py-1 text-[0.5rem] font-bold text-[#C27050]">
            Vider
          </span>
        </div>
      </div>

      <ul className="divide-y divide-[#D5CEBD]/60">
        {lines.map((line) => (
          <li key={line.name} className="flex items-center gap-2 px-3.5 py-2">
            <span className="grid size-5 shrink-0 place-items-center rounded-[0.375rem] bg-[#E6DFCF] text-[0.5625rem] font-extrabold text-[#262218]">
              {line.qty}×
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.75rem] font-semibold text-[#262218]">{line.name}</p>
              {line.offered ? (
                <p className="text-[0.5rem] font-bold tracking-wide text-[#1E3D2A] uppercase">
                  {line.offered} offert{line.offered > 1 ? "s" : ""}
                </p>
              ) : null}
            </div>
            <div className="text-right">
              {line.struck ? (
                <p className="text-[0.5625rem] text-[#6B5F52]/70 line-through">{line.struck}</p>
              ) : null}
              <p className="text-[0.75rem] font-bold text-[#1E3D2A]">{line.price}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-auto space-y-1.5 border-t border-[#D5CEBD]/70 px-3.5 py-2.5">
        {subtotal ? (
          <div className="flex items-center justify-between text-[0.6875rem] text-[#6B5F52]">
            <span>Sous-total</span>
            <span className="tabular-nums">{subtotal}</span>
          </div>
        ) : null}
        <div className="flex items-baseline justify-between">
          <span className="text-[0.75rem] font-semibold text-[#6B5F52]">Total</span>
          <span className="text-[1.25rem] font-extrabold tabular-nums text-[#262218]">
            {total}
          </span>
        </div>
      </div>

      {payActions ? (
        <div className="grid grid-cols-2 gap-2 px-3.5 pb-3.5">
          <span className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[0.75rem] bg-[#1E3D2A] text-[0.6875rem] font-extrabold tracking-wide text-[#F8F4EE] uppercase">
            Carte
          </span>
          <span className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[0.75rem] bg-[#C27050] text-[0.6875rem] font-extrabold tracking-wide text-[#F8F4EE] uppercase">
            Espèces
          </span>
        </div>
      ) : null}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Paiement en espèces (numpad + rendu de monnaie)
   -------------------------------------------------------------------------- */

export function AppCashModal({
  total = "42,50 €",
  received = "50,00 €",
  change = "7,50 €",
  className,
}: {
  total?: string;
  received?: string;
  change?: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-card border border-[#D5CEBD] bg-[#F9F3E8]", className)}>
      <div className="border-b border-[#D5CEBD]/70 bg-[#C27050]/10 px-3.5 py-2.5">
        <p className="text-[0.5625rem] font-bold tracking-[0.1em] text-[#C27050] uppercase">
          Paiement en espèces
        </p>
        <div className="mt-1 flex items-baseline justify-between">
          <span className="text-[0.75rem] font-medium text-[#6B5F52]">À encaisser</span>
          <span className="text-[1.25rem] font-extrabold tabular-nums text-[#C27050]">{total}</span>
        </div>
      </div>

      <div className="space-y-2 px-3.5 py-3">
        <div className="rounded-[0.75rem] bg-[#EDE7DA] px-2.5 py-2">
          <div className="flex items-center justify-between text-[0.6875rem]">
            <span className="font-medium text-[#6B5F52]">Reçu</span>
            <span className="text-[1rem] font-extrabold tabular-nums text-[#262218]">{received}</span>
          </div>
          <div className="mt-1 flex items-center justify-between border-t border-[#D5CEBD]/70 pt-1 text-[0.6875rem]">
            <span className="font-medium text-[#1E3D2A]">Rendu</span>
            <span className="font-extrabold tabular-nums text-[#1E3D2A]">{change}</span>
          </div>
        </div>

        <div className="grid grid-cols-6 gap-1">
          {["5 €", "10 €", "20 €", "50 €", "100 €", "200 €"].map((quick, i) => (
            <span
              key={quick}
              className={cn(
                "rounded-[0.5rem] py-1.5 text-center text-[0.5rem] font-bold",
                i === 3 ? "bg-[#C27050] text-[#F8F4EE]" : "bg-[#E6DFCF] text-[#6B5F52]",
              )}
            >
              {quick}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-1">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", ","].map((key) => (
            <span
              key={key}
              className={cn(
                "grid h-7 place-items-center rounded-[0.5rem] text-[0.8125rem] font-bold",
                key === "C" ? "bg-[#C23030]/10 text-[#C23030]" : "bg-[#EDE7DA] text-[#262218]",
              )}
            >
              {key}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 border-t border-[#D5CEBD]/70 px-3.5 py-2.5">
        <span className="inline-flex h-8 items-center justify-center rounded-[0.625rem] bg-[#E6DFCF] text-[0.6875rem] font-bold text-[#6B5F52]">
          Annuler
        </span>
        <span className="inline-flex h-8 items-center justify-center rounded-[0.625rem] bg-[#C27050] text-[0.6875rem] font-bold text-[#F8F4EE]">
          Valider
        </span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Plan de salle
   -------------------------------------------------------------------------- */

/**
 * Plan de salle. Le produit réel affiche une grille de cartes (pas un plan
 * graphique) : nom de table, nombre de places, bordure terracotta et badge
 * « Addition ouverte » dès qu'une note est en cours.
 */
export function AppTableMap({
  tables,
  className,
}: {
  tables: {
    id: number;
    name: string;
    seats: number;
    status: "libre" | "ouverte" | "encaisse";
    total?: string;
  }[];
  className?: string;
}) {
  const labels = { libre: "Libre", ouverte: "Addition ouverte", encaisse: "À encaisser" };

  return (
    <div className={cn("grid grid-cols-3 gap-2", className)}>
      {tables.map((table) => {
        const open = table.status !== "libre";
        const toCollect = table.status === "encaisse";
        return (
          <div
            key={table.id}
            className={cn(
              "relative flex flex-col items-center gap-1.5 rounded-[0.875rem] border-[1.5px] bg-[#F9F3E8] px-2 py-2.5 text-center",
              open ? "border-[#C27050]" : "border-[#D5CEBD]",
            )}
          >
            {open ? (
              <span
                className={cn(
                  "rounded-pill px-1.5 py-0.5 text-[0.4375rem] font-extrabold",
                  toCollect ? "bg-[#C27050] text-[#F8F4EE]" : "bg-[#C27050]/20 text-[#C27050]",
                )}
              >
                {labels[table.status]}
              </span>
            ) : (
              <span className="rounded-pill bg-[#E6DFCF] px-1.5 py-0.5 text-[0.4375rem] font-bold text-[#6B5F52]">
                {labels.libre}
              </span>
            )}

            {/* vue de dessus : chaises haut/bas + plateau */}
            <div className="relative w-full">
              <div className="mx-auto flex w-[70%] justify-between">
                {Array.from({ length: 2 }).map((_, i) => (
                  <span key={i} className="size-1.5 rounded-full bg-[#D5CEBD]" />
                ))}
              </div>
              <div
                className={cn(
                  "mt-0.5 grid h-8 place-items-center rounded-[0.5rem] border-[1.5px] bg-[#F9F3E8] px-1",
                  open ? "border-[#C27050]" : "border-[#D5CEBD]",
                )}
              >
                <span className="text-[0.6875rem] leading-none font-extrabold text-[#262218]">
                  {table.name}
                </span>
              </div>
              <div className="mx-auto mt-0.5 flex w-[70%] justify-between">
                {Array.from({ length: 2 }).map((_, i) => (
                  <span key={i} className="size-1.5 rounded-full bg-[#D5CEBD]" />
                ))}
              </div>
            </div>

            <span className="text-[0.5rem] font-semibold text-[#6B5F52]">
              {table.seats} place{table.seats > 1 ? "s" : ""}
            </span>
            {table.total ? (
              <span className="text-[0.5625rem] font-extrabold tabular-nums text-[#1E3D2A]">
                {table.total}
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------------------
   Stocks
   -------------------------------------------------------------------------- */

export function AppStockTable({
  rows,
  className,
}: {
  rows: { name: string; stock: number; unit: string; threshold: number }[];
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-[0.875rem] border border-[#D5CEBD] bg-[#F9F3E8]", className)}>
      <div className="grid grid-cols-[1fr_4rem_5.5rem] gap-2 border-b border-[#D5CEBD]/70 bg-[#E6DFCF]/60 px-3 py-2 text-[0.5rem] font-bold tracking-wide text-[#6B5F52] uppercase">
        <span>Produit</span>
        <span className="text-right">Stock</span>
        <span className="text-right">État</span>
      </div>
      <ul className="divide-y divide-[#D5CEBD]/50">
        {rows.map((row) => {
          const low = row.stock <= row.threshold;
          const out = row.stock === 0;
          return (
            <li
              key={row.name}
              className="grid grid-cols-[1fr_4rem_5.5rem] items-center gap-2 px-3 py-2"
            >
              <span className="truncate text-[0.6875rem] font-semibold text-[#262218]">
                {row.name}
              </span>
              <span className="text-right text-[0.6875rem] font-bold tabular-nums text-[#262218]">
                {row.stock} <span className="text-[0.5rem] font-medium text-[#6B5F52]">{row.unit}</span>
              </span>
              <span
                className={cn(
                  "justify-self-end rounded-pill px-1.5 py-0.5 text-[0.5rem] font-bold",
                  out
                    ? "bg-[#c23030]/12 text-[#c23030]"
                    : low
                      ? "bg-[#C27050]/18 text-[#C27050]"
                      : "bg-[#27ae60]/15 text-[#1E3D2A]",
                )}
              >
                {out ? "Rupture" : low ? "Seuil bas" : "OK"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Conformité : clôture Z et sceau
   -------------------------------------------------------------------------- */

export function AppClosureCard({
  reference = "Z-2026-0142",
  date = "Sam. 14 mars 2026 · 23:58",
  total = "2 847,50 €",
  payments,
  seal = "a7f3…9c21",
  chain = 142,
  className,
}: {
  reference?: string;
  date?: string;
  total?: string;
  payments: { label: string; value: string }[];
  seal?: string;
  chain?: number;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-card border border-[#D5CEBD] bg-[#F9F3E8]", className)}>
      <div className="flex items-center justify-between border-b border-[#D5CEBD]/70 px-3.5 py-2.5">
        <div>
          <p className="text-[0.5625rem] font-bold tracking-wide text-[#6B5F52] uppercase">
            Clôture de caisse (Z)
          </p>
          <p className="text-[0.8125rem] font-extrabold text-[#262218]">{reference}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-pill bg-[#27ae60]/15 px-2 py-1 text-[0.5625rem] font-bold text-[#1E3D2A]">
          <span className="size-1.5 rounded-full bg-[#27ae60]" />
          Scellée
        </span>
      </div>

      <div className="px-3.5 py-3">
        <p className="text-[0.5625rem] text-[#6B5F52]">{date}</p>
        <p className="mt-1 text-[1.25rem] font-extrabold tabular-nums text-[#262218]">{total}</p>

        <ul className="mt-3 space-y-1">
          {payments.map((payment) => (
            <li key={payment.label} className="flex items-center justify-between text-[0.625rem]">
              <span className="text-[#6B5F52]">{payment.label}</span>
              <span className="font-bold tabular-nums text-[#262218]">{payment.value}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-1 border-t border-[#D5CEBD]/70 bg-[#E6DFCF]/40 px-3.5 py-2.5">
        <div className="flex items-center justify-between text-[0.5625rem]">
          <span className="text-[#6B5F52]">Sceau SHA-256</span>
          <span className="font-mono font-bold text-[#262218]">{seal}</span>
        </div>
        <div className="flex items-center justify-between text-[0.5625rem]">
          <span className="text-[#6B5F52]">Chaîne</span>
          <span className="font-bold text-[#262218]">n° {chain} · intègre</span>
        </div>
      </div>
    </div>
  );
}

/** Journal des événements de conformité (libellés réels du produit). */
export function AppAuditLog({
  events,
  className,
}: {
  events: { time: string; label: string; detail: string; kind: "sale" | "credit" | "closure" | "cart" }[];
  className?: string;
}) {
  const kinds = {
    sale: { dot: "bg-[#1E3D2A]", label: "bg-[#E6DFCF] text-[#262218]" },
    credit: { dot: "bg-[#C27050]", label: "bg-[#C27050] text-[#F8F4EE]" },
    closure: { dot: "bg-[#2D3748]", label: "bg-[#2D3748] text-[#F8F4EE]" },
    cart: { dot: "bg-[#6B5F52]", label: "bg-[#EDE7DA] text-[#6B5F52]" },
  };

  return (
    <div className={cn("overflow-hidden rounded-[0.875rem] border border-[#D5CEBD] bg-[#F9F3E8]", className)}>
      <div className="border-b border-[#D5CEBD]/70 px-3 py-2">
        <p className="text-[0.625rem] font-extrabold text-[#262218]">Journal des événements</p>
        <p className="text-[0.5rem] text-[#6B5F52]">Corrections avant encaissement</p>
      </div>
      <ul className="divide-y divide-[#D5CEBD]/50">
        {events.map((event) => (
          <li key={`${event.time}-${event.label}`} className="flex items-start gap-2 px-3 py-2">
            <span className={cn("mt-1 size-1.5 shrink-0 rounded-full", kinds[event.kind].dot)} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "rounded-pill px-1.5 py-0.5 text-[0.4375rem] font-bold uppercase",
                    kinds[event.kind].label,
                  )}
                >
                  {event.label}
                </span>
                <span className="text-[0.5rem] text-[#6B5F52]/70">{event.time}</span>
              </div>
              <p className="mt-0.5 text-[0.5625rem] font-medium text-[#6B5F52]">{event.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Statistiques
   -------------------------------------------------------------------------- */

export function AppKpiRow({
  items,
  className,
}: {
  items: { label: string; value: string; delta?: string }[];
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-3 gap-2", className)}>
      {items.map((item) => (
        <div key={item.label} className="rounded-[0.75rem] border border-[#D5CEBD] bg-[#F9F3E8] px-2.5 py-2">
          <p className="text-[0.4375rem] font-bold tracking-wide text-[#6B5F52] uppercase">
            {item.label}
          </p>
          <p className="mt-0.5 text-[0.875rem] font-extrabold tabular-nums text-[#262218]">
            {item.value}
          </p>
          {item.delta ? (
            <p className="text-[0.4375rem] font-bold text-[#27ae60]">▲ {item.delta}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

/** Histogramme des ventes, à la manière de l'onglet Statistiques. */
export function AppBarChart({
  values,
  labels,
  className,
}: {
  values: number[];
  labels?: string[];
  className?: string;
}) {
  const max = Math.max(...values, 1);
  return (
    <div className={cn("rounded-[0.75rem] border border-[#D5CEBD] bg-[#F9F3E8] p-2.5", className)}>
      <div className="flex h-20 items-end gap-1">
        {values.map((value, i) => (
          <span
            key={i}
            style={{ height: `${Math.max(6, Math.round((value / max) * 100))}%` }}
            className={cn(
              "flex-1 rounded-t-[0.25rem]",
              i === values.length - 1 ? "bg-[#1E3D2A]" : "bg-[#1E3D2A]/18",
            )}
          />
        ))}
      </div>
      {labels ? (
        <div className="mt-1.5 flex gap-1">
          {labels.map((label, i) => (
            <span key={i} className="flex-1 text-center text-[0.4375rem] font-medium text-[#6B5F52]">
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Ventilation de TVA par taux (bilan réglementaire). */
export function AppVatBreakdown({
  rows,
  className,
}: {
  rows: { rate: string; ht: string; vat: string; ttc: string }[];
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-[0.75rem] border border-[#D5CEBD] bg-[#F9F3E8]", className)}>
      <div className="grid grid-cols-[3rem_1fr_1fr_1fr] gap-1 border-b border-[#D5CEBD]/70 px-2.5 py-1.5 text-[0.4375rem] font-bold tracking-wide text-[#6B5F52] uppercase">
        <span>Taux</span>
        <span className="text-right">HT</span>
        <span className="text-right">TVA</span>
        <span className="text-right">TTC</span>
      </div>
      <ul className="divide-y divide-[#D5CEBD]/50">
        {rows.map((row) => (
          <li
            key={row.rate}
            className="grid grid-cols-[3rem_1fr_1fr_1fr] gap-1 px-2.5 py-1.5 text-[0.5625rem]"
          >
            <span className="font-bold text-[#262218]">{row.rate}</span>
            <span className="text-right tabular-nums text-[#6B5F52]">{row.ht}</span>
            <span className="text-right tabular-nums text-[#6B5F52]">{row.vat}</span>
            <span className="text-right font-bold tabular-nums text-[#262218]">{row.ttc}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Bandeau de conformité affiché en pied d'écran par l'app (libellé réel). */
export function AppComplianceFooter({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 rounded-[0.625rem] border border-[#D5CEBD]/70 bg-[#E6DFCF]/60 px-2.5 py-1.5",
        className,
      )}
    >
      <span className="inline-flex items-center gap-1 text-[0.5rem] font-semibold text-[#262218]/60">
        <span className="size-1.5 rounded-full bg-[#27ae60]" />
        CashPad v1.1.0 · Caisse C-042
      </span>
      <span className="text-[0.5rem] font-medium text-[#6B5F52]">Art. 88 CGI</span>
    </div>
  );
}

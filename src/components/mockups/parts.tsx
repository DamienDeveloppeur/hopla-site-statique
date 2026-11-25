import { cn } from "@/lib/design";

/* ============================================================================
   MAQUETTES D'INTERFACE
   Reconstitutions en JSX des écrans du visuel de référence :
   pilules flottantes, cartes de notification en verre, listes de commandes.
   ========================================================================== */

/** Étiquette flottante avec icône — « Casual », « Professional », etc. */
export function FloatingTag({
  label,
  icon,
  className,
  rotate = 0,
  delay = 0,
}: {
  label: string;
  icon?: React.ReactNode;
  className?: string;
  rotate?: number;
  delay?: number;
}) {
  return (
    <span
      style={{ transform: `rotate(${rotate}deg)`, animationDelay: `${delay}ms` }}
      className={cn(
        "glass-strong animate-float inline-flex items-center gap-2 rounded-[0.875rem] px-3 py-2",
        "text-[0.6875rem] font-semibold whitespace-nowrap text-ink-700",
        className,
      )}
    >
      {icon ? (
        <span className="grid size-4 place-items-center rounded-md bg-lilac-100 text-lilac-400">
          {icon}
        </span>
      ) : null}
      {label}
    </span>
  );
}

/** Carte « notification » en verre, comme les messages du visuel. */
export function NotificationCard({
  name,
  message,
  meta,
  avatarClass = "from-blush-300 to-lilac-300",
  initials,
  className,
  style,
}: {
  name: string;
  message?: string;
  meta?: React.ReactNode;
  avatarClass?: string;
  initials: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={style}
      className={cn(
        "glass-strong flex w-full items-start gap-3 rounded-tile p-3",
        "transition-transform duration-500 ease-out hover:-translate-y-0.5",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-[0.75rem] bg-linear-to-br text-[0.6875rem] font-bold text-white",
          avatarClass,
        )}
      >
        {initials}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[0.8125rem] font-bold text-ink-900">{name}</p>
        {message ? (
          <p className="truncate text-[0.75rem] text-ink-500">{message}</p>
        ) : null}
        {meta ? <div className="mt-1.5">{meta}</div> : null}
      </div>
    </div>
  );
}

/** Barre de progression fine, utilisée dans les maquettes de reporting. */
export function ProgressBar({
  value,
  className,
  barClassName,
}: {
  value: number;
  className?: string;
  barClassName?: string;
}) {
  return (
    <span className={cn("block h-1.5 w-full overflow-hidden rounded-pill bg-ink-900/8", className)}>
      <span
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        className={cn(
          "block h-full rounded-pill bg-[linear-gradient(90deg,#c27050,#2f5a40)]",
          barClassName,
        )}
      />
    </span>
  );
}

/** Barre de navigation inférieure du mockup téléphone. */
export function HomeIndicator({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("mx-auto block h-1 w-24 rounded-pill bg-ink-900/85", className)}
    />
  );
}

/** Encoche du téléphone. */
export function Notch({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("absolute left-1/2 top-3 h-1.5 w-16 -translate-x-1/2 rounded-pill bg-ink-900/90", className)}
    />
  );
}

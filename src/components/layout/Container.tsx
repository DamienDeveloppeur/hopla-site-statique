import { cn } from "@/lib/design";

type ContainerProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Largeur maximale : `default` (1200px), `wide` (1360px) ou `narrow` (820px). */
  size?: "default" | "wide" | "narrow";
};

const sizes = {
  default: "max-w-[1200px]",
  wide: "max-w-[1360px]",
  narrow: "max-w-[820px]",
} as const;

export function Container({ className, size = "default", ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-5 sm:px-8 lg:px-10", sizes[size], className)}
      {...props}
    />
  );
}

import { cn } from "@/lib/design";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/primitives/Reveal";

/** Enseignes équipées — présentées en logotypes textuels, sans assets externes. */
const brands = [
  { name: "Bagelstein", weight: "font-extrabold" },
  { name: "Les Relais d'Alsace", weight: "font-semibold" },
  { name: "Vapiano", weight: "font-bold" },
  { name: "Bistro Régent", weight: "font-extrabold" },
  { name: "Bivouak", weight: "font-bold" },
  { name: "Amorino", weight: "font-semibold" },
  { name: "Big Fernand", weight: "font-extrabold" },
  { name: "Cojean", weight: "font-bold" },
  { name: "Pitaya", weight: "font-semibold" },
  { name: "Columbus Café", weight: "font-bold" },
];

export function LogoMarquee() {
  return (
    <section className="relative py-14 sm:py-16">
      <Container size="wide">
        <Reveal className="text-center">
          <p className="text-[0.8125rem] font-semibold tracking-[0.14em] text-ink-400 uppercase">
            Plus de 12 000 restaurateurs nous font confiance
          </p>
        </Reveal>
      </Container>

      <Reveal delay={100} className="mask-fade-x mt-9 flex overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-14 pr-14">
          {[...brands, ...brands].map((brand, i) => (
            <span
              key={`${brand.name}-${i}`}
              aria-hidden={i >= brands.length}
              className={cn(
                "font-display shrink-0 text-xl whitespace-nowrap text-ink-300 transition-colors duration-300 hover:text-ink-700 sm:text-2xl",
                brand.weight,
              )}
            >
              {brand.name}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

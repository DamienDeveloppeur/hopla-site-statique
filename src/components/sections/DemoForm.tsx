"use client";

import { useState } from "react";
import { cn } from "@/lib/design";
import { Button } from "@/components/primitives/Button";
import { Check } from "@/components/primitives/icons";

const establishmentTypes = [
  "Restaurant / Brasserie",
  "Bar",
  "Fast-food",
  "Coffee shop",
  "Pizzeria",
  "Boulangerie",
  "Crêperie",
  "Food truck",
  "Salle de spectacle",
  "Autre",
];

/**
 * Formulaire de demande de démo. Validation côté client puis confirmation
 * immédiate (le branchement CRM/API se fait en remplaçant `onSubmit`).
 */
export function DemoForm() {
  const [sent, setSent] = useState(false);
  const [type, setType] = useState(establishmentTypes[0]);

  if (sent) {
    return (
      <div className="rounded-card border border-mint-200 bg-mint-50 p-8 text-center shadow-soft">
        <span className="mx-auto grid size-14 place-items-center rounded-tile bg-white text-mint-400 shadow-soft">
          <Check className="size-7" />
        </span>
        <h2 className="font-display mt-5 text-[1.375rem] font-extrabold text-ink-900">
          Demande envoyée.
        </h2>
        <p className="mx-auto mt-2 max-w-sm text-[0.9375rem] leading-relaxed text-ink-500">
          Un conseiller vous rappelle sous 24 h ouvrées pour caler un créneau. Vous recevrez aussi un
          e-mail de confirmation avec les créneaux disponibles.
        </p>
        <p className="mt-4 text-[0.75rem] text-ink-400">
          Aucun engagement, aucune carte bancaire demandée.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 text-[0.8125rem] font-semibold text-ink-700 underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink-900"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="rounded-card border border-line bg-white/90 p-6 shadow-card backdrop-blur-md sm:p-8"
    >
      <h2 className="font-display text-[1.25rem] font-extrabold text-ink-900">
        Demander une démonstration
      </h2>
      <p className="mt-1 text-[0.8125rem] text-ink-500">
        Vingt minutes, avec votre carte et vos prix si possible.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field label="Prénom et nom" name="nom" placeholder="Lucie Beaumont" required />
        <Field label="Établissement" name="etablissement" placeholder="Mon Bistro" required />
        <Field label="Téléphone" name="telephone" type="tel" placeholder="06 12 34 56 78" required />
        <Field label="E-mail professionnel" name="email" type="email" placeholder="contact@monbistro.fr" required />
        <Field label="Code postal" name="codePostal" placeholder="33000" inputMode="numeric" />

        <label className="block">
          <span className="text-[0.75rem] font-semibold text-ink-700">Type d'établissement</span>
          <select
            name="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-pill border border-line-strong bg-white px-4 text-[0.875rem] text-ink-900 focus:border-lilac-300 focus:outline-none"
          >
            {establishmentTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-4 block">
        <span className="text-[0.75rem] font-semibold text-ink-700">
          Ce qui vous bloque aujourd'hui <span className="font-normal text-ink-400">(optionnel)</span>
        </span>
        <textarea
          name="message"
          rows={3}
          placeholder="Ma caisse actuelle est lente, je cherche à gérer mes tables et à être en règle…"
          className="mt-1.5 w-full resize-none rounded-card border border-line-strong bg-white px-4 py-3 text-[0.875rem] text-ink-900 placeholder:text-ink-300 focus:border-lilac-300 focus:outline-none"
        />
      </label>

      <label className="mt-4 flex items-start gap-2.5">
        <input type="checkbox" required className="mt-0.5 size-4 accent-ink-900" />
        <span className="text-[0.75rem] leading-relaxed text-ink-500">
          J'accepte d'être recontacté au sujet de ma demande. Aucun engagement, aucune donnée
          revendue.
        </span>
      </label>

      <Button type="submit" size="lg" withChip className="mt-6 w-full">
        Envoyer ma demande
      </Button>

      <p className="mt-3 text-center text-[0.6875rem] text-ink-400">
        Réponse d'un conseiller sous 24 h ouvrées.
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
  required,
  inputMode,
}: {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  inputMode?: "numeric" | "text";
}) {
  return (
    <label className="block">
      <span className={cn("text-[0.75rem] font-semibold text-ink-700")}>
        {label}
        {required ? <span className="text-blush-400"> *</span> : null}
      </span>
      <input
        type={type}
        name={name}
        required={required}
        inputMode={inputMode}
        placeholder={placeholder}
        className="mt-1.5 h-11 w-full rounded-pill border border-line-strong bg-white px-4 text-[0.875rem] text-ink-900 placeholder:text-ink-300 focus:border-lilac-300 focus:outline-none"
      />
    </label>
  );
}

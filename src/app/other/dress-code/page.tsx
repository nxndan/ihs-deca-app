import type { Metadata } from "next";
import { Check, X } from "lucide-react";

export const metadata: Metadata = {
  title: "Dress Code",
  description:
    "IHS DECA competition dress code: required attire for male and female competitors and what not to wear.",
};

const MALE = [
  "Suit, blazer, or coat in a neutral color (gray, blue, black).",
  "Suit pants or dress slacks that match the coat (beige works too).",
  "Belt in a neutral color.",
  "Collared dress shirt in a neutral color.",
  "Necktie: keep the color and pattern modest and not distracting.",
  "Dress shoes in black or brown.",
];

const FEMALE = [
  "No neckwear required. An ascot or scarf is welcome if you'd like.",
  'Flats, pumps, or heels no higher than 2". Be ready to walk in them.',
  "Plain or painted nails are fine; avoid fake nails.",
  "Modest, simple jewelry is allowed.",
  "We frown on skirts (too often worn inappropriately), so stick to pants. :)",
];

const DONT = [
  "Hats (religious headwear is OK)",
  "Jeans or denim",
  "Sweatpants",
  "Quarter-zips",
  "Sneakers",
  "Crop tops",
  "Short sleeves",
];

function Item({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-foreground/85">
      <Check className="mt-1 h-4 w-4 shrink-0 text-royal-bright" />
      <span>{children}</span>
    </li>
  );
}

export default function DressCodePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12">
      <header className="page-head !mb-0">
        <h1 className="page-title">Dress code</h1>
        <p className="page-lede">
          What to wear at every DECA competition. Competitors who are out of
          dress code are disqualified.
        </p>
      </header>

      {/* Male / Female */}
      <div className="grid gap-12 md:grid-cols-2">
        <section>
          <h2 className="section-title border-b border-border pb-3">Male</h2>
          <ul className="mt-5 space-y-3.5">
            {MALE.map((t) => (
              <Item key={t}>{t}</Item>
            ))}
            <Item>
              Dark dress socks matching your pants.{" "}
              <span className="font-semibold text-foreground">
                do not skip this.
              </span>
            </Item>
          </ul>
        </section>

        <section>
          <h2 className="section-title border-b border-border pb-3">Female</h2>
          <p className="mt-4 text-[0.9375rem] text-muted-foreground">
            Everything the males wear, with these exceptions:
          </p>
          <ul className="mt-5 space-y-3.5">
            {FEMALE.map((t) => (
              <Item key={t}>{t}</Item>
            ))}
          </ul>
        </section>
      </div>

      {/* Do not wear */}
      <section>
        <h2 className="section-title border-b border-border pb-3">Do not wear</h2>
        <ul className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {DONT.map((t) => (
            <li
              key={t}
              className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-foreground/85"
            >
              <X className="mt-1 h-4 w-4 shrink-0 text-destructive" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

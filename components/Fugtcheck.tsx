import { CheckList, emailHref, Eyebrow, ImageFrame, phoneHref, PrimaryLink, Section } from "@/components/shared";

const image =
  "/images/generated/fugtcheck-technician-measuring.jpg";

const checks = [
  "Lufttemperatur og relativ fugtighed",
  "Beregnet dugpunkt",
  "Overfladetemperatur på rør, ventiler og filtre",
  "Forskel på måling ved affugter og problemområder",
  'Luftbevægelse og "døde zoner"',
  "Eksisterende affugters placering, rørføring og afløb",
  "Styring, hygrostat og setpunkt",
  "Synlige tegn på kondens, rust, korrosion eller skimmel",
];

const packages = [
  ["Fugtcheck", "Måling, rapport, anbefaling", "Ring / mail"],
  ["Optimering", "Rørføring, luftfordeling, indregulering af eksisterende anlæg", "Ring / mail"],
  ["Komplet anlæg", "Dimensionering, affugter, montage, styring, service", "Ring / mail"],
  ["Serviceaftale", "Årligt eftersyn, fugtmåling, rapport til bestyrelse", "Ring / mail"],
];

export default function Fugtcheck() {
  return (
    <Section id="fugtcheck" className="bg-offwhite">
      <div className="mb-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {packages.map(([name, content, contact]) => (
          <div key={name} className="rounded-lg bg-white p-6 shadow-soft">
            <h3 className="font-heading text-lg font-bold text-deep">{name}</h3>
            <p className="mt-3 text-sm leading-6 text-muted">{content}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-accent">{contact}</p>
          </div>
        ))}
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow>Produkt 1</Eyebrow>
          <h2 className="mt-4 font-heading text-3xl font-bold text-deep md:text-4xl">
            Fugtcheck Vandværk
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            Et fugtcheck afklarer, om vandværkets nuværende affugtning faktisk virker i hele rummet — ikke kun ved affugteren. Vi måler temperaturer, relativ fugtighed og dugpunkt flere steder og sammenholder det med overfladetemperaturen på rør, ventiler og kolde installationer.
          </p>
          <div className="mt-8">
            <CheckList items={checks} columns />
          </div>
          <blockquote className="mt-8 rounded border-l-4 border-accent bg-white p-4 italic text-muted">
            “En overskuelig rapport med vurdering af kondensrisiko, anbefaling til forbedring og et konkret tilbud — klar til bestyrelsesmødet.”
          </blockquote>
          <div className="mt-8 flex flex-wrap gap-4">
            <PrimaryLink href={phoneHref} ariaLabel="Ring til LD Fugtteknik på 20 40 42 06">
              Book fugtcheck — ring 20 40 42 06
            </PrimaryLink>
            <a
              href={emailHref}
              aria-label="Send e-mail til jakob@ldmontage.dk"
              className="rounded border-2 border-accent px-7 py-3 font-heading text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              Skriv til Jakob
            </a>
          </div>
        </div>
        <ImageFrame src={image} alt="Tekniker udfører fugtmåling med professionelt måleudstyr" />
      </div>
    </Section>
  );
}

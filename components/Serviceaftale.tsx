import { CheckList, Eyebrow, OutlineLink, phoneHref, Section } from "@/components/shared";

const checks = [
  "Årligt eller halvårligt eftersyn",
  "Kontrol og rens af filter, rotor, køleflade og ventilator",
  "Kontrol af afløb, afkast og varmelegeme/regenerering",
  "Test og kalibrering af følere",
  "Kontrol af styring og alarmer",
  "Fugtmåling og dugpunktsvurdering ved kritiske rør",
  "Servicejournal og anbefalinger til forbedring",
];

export default function Serviceaftale() {
  return (
    <Section id="serviceaftale" className="bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <Eyebrow>Produkt 3</Eyebrow>
          <h2 className="mt-4 font-heading text-3xl font-bold text-deep md:text-4xl">
            LD Serviceaftale Fugtteknik
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            En serviceaftale sikrer, at anlægget forbliver optimalt indstillet — og giver bestyrelsen dokumentation for, at vandværket er fugtsikret.
          </p>
          <div className="mt-8">
            <CheckList items={checks} />
          </div>
        </div>
        <div className="rounded-lg bg-deep p-8 text-white shadow-lg">
          <p className="font-heading text-2xl font-bold">
            Inkluderet: Årlig fugtrapport til bestyrelsen
          </p>
          <p className="mt-5 leading-8 text-white/75">
            Rapporten viser nuværende fugtniveau, dugpunkt, kondensrisiko, driftsstatus og anbefalinger — med billeder fra målepunkter og en klar konklusion.
          </p>
          <div className="mt-8">
            <OutlineLink href={phoneHref} ariaLabel="Ring til LD Fugtteknik på 20 40 42 06" light>
              Hør om serviceaftale
            </OutlineLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

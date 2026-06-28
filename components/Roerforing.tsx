import { WarningIcon } from "@/components/icons";
import { Eyebrow, ImageFrame, OutlineLink, phoneHref, Section } from "@/components/shared";

const image =
  "/images/generated/roerforing-air-distribution-pipes.jpg";

const mistakes = [
  "Affugter i hjørne — udblæsning rammer væggen",
  "Sug og blæs sidder for tæt på hinanden",
  "Fugtføler placeret i tørzone ved affugter",
  "Ingen luftbevægelse bag rør og installationer",
  "Rørføring lavet uden beregning af tryktab",
  "Ingen dokumentation for effekt",
];

export default function Roerforing() {
  return (
    <Section id="roerforing" className="bg-deep text-white">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <ImageFrame
          src={image}
          alt="Metalliske rørføringer i industrielt anlæg"
          className="opacity-90"
        />
        <div>
          <Eyebrow light>Faglig fordybelse</Eyebrow>
          <h2 className="mt-4 font-heading text-3xl font-bold text-white md:text-4xl">
            En affugter virker kun dér, hvor luften kommer frem
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/75">
            En affugter på gulvet behandler luften umiddelbart omkring sig. Men kondensrisikoen opstår typisk ved kolde rør, ventiler, filtre og hjørner med stillestående luft. Professionel affugtning handler om luftfordeling — ikke kun maskinkapacitet.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div className="rounded-lg border border-white/20 bg-white/5 p-5">
              <h3 className="font-heading text-lg font-bold">Tør luft hen til problemområderne</h3>
              <p className="mt-3 leading-7 text-white/70">
                Indblæsning placeres, så tør luft bevæger sig hen over kolde rør, ventiler og udsatte zoner.
              </p>
            </div>
            <div className="rounded-lg border border-white/20 bg-white/5 p-5">
              <h3 className="font-heading text-lg font-bold">Fugtig luft føres korrekt tilbage</h3>
              <p className="mt-3 leading-7 text-white/70">
                Returluft/sug placeres for at undgå kortslutning, hvor tør luft returnerer direkte til affugteren.
              </p>
            </div>
          </div>
          <ul className="mt-8 grid gap-3 text-white/85">
            {mistakes.map((mistake) => (
              <li key={mistake} className="flex gap-3">
                <WarningIcon className="mt-0.5 h-5 w-5 shrink-0 text-lblue" />
                <span>{mistake}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <OutlineLink href={phoneHref} ariaLabel="Ring til LD Fugtteknik på 20 40 42 06" light>
              Hør om rørføring på jeres vandværk
            </OutlineLink>
          </div>
        </div>
      </div>
    </Section>
  );
}

import { ChartIcon, RulerIcon, ToolIcon } from "@/components/icons";
import { emailHref, Eyebrow, ImageFrame, PrimaryLink, Section } from "@/components/shared";

const image =
  "/images/generated/komplet-anlaeg-pumpehus-pipes.jpg";

const process = [
  {
    icon: RulerIcon,
    title: "Projektering",
    text: "Teknisk opmåling, dimensionering og valg af affugtertype",
  },
  {
    icon: ToolIcon,
    title: "Montage",
    text: "Affugter, rørføring, følere, styring og eltilslutning",
  },
  {
    icon: ChartIcon,
    title: "Indregulering",
    text: "Før/efter-måling og opsætning til online overvågning",
  },
];

export default function KompletAnlaeg() {
  return (
    <Section id="komplet-anlaeg" className="bg-white">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Produkt 2</Eyebrow>
        <h2 className="mt-4 font-heading text-3xl font-bold text-deep md:text-4xl">
          Komplet affugtningsanlæg
        </h2>
        <p className="mt-5 text-lg leading-8 text-muted">
          Et korrekt anlæg handler ikke kun om maskinens størrelse. Det handler om at få tør luft frem til de steder, hvor kondensrisikoen er størst. Vi projekterer, monterer og indregulerer — fra første måling til idriftsættelse.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {process.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-lg bg-offwhite p-6 text-center shadow-soft">
            <Icon className="mx-auto h-10 w-10 text-accent" />
            <h3 className="mt-5 font-heading text-xl font-bold text-deep">{title}</h3>
            <p className="mt-3 leading-7 text-muted">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
        <div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-lblue p-6">
              <h3 className="font-heading text-xl font-bold text-deep">Kondensaffugter</h3>
              <ul className="mt-5 space-y-3 text-muted">
                <li>Egnet til rum over ca. 15 °C</li>
                <li>Lavt elforbrug pr. liter ved varme forhold</li>
                <li>OBS: Kapaciteten falder ved lave temperaturer</li>
              </ul>
            </div>
            <div className="rounded-lg border-2 border-accent bg-offwhite p-6">
              <p className="font-heading text-xs font-semibold uppercase tracking-widest text-accent">
                Anbefales
              </p>
              <h3 className="mt-2 font-heading text-xl font-bold text-deep">Adsorptionsaffugter</h3>
              <ul className="mt-5 space-y-3 text-muted">
                <li>Stabil drift ved lave temperaturer og lavt dugpunkt</li>
                <li>Velegnet til korrekt rørføring og online styring</li>
                <li>Anbefales til de fleste vandværker</li>
              </ul>
            </div>
          </div>
          <blockquote className="mt-8 rounded border-l-4 border-accent bg-offwhite p-4 italic text-muted">
            “Vi vælger altid løsning på baggrund af måling — ikke antagelser.”
          </blockquote>
          <div className="mt-8">
            <PrimaryLink href={emailHref} ariaLabel="Send e-mail til jakob@ldmontage.dk">
              Få tilbud på komplet anlæg
            </PrimaryLink>
          </div>
        </div>
        <ImageFrame src={image} alt="Rør og ventiler i et vandværks pumpehus" />
      </div>
    </Section>
  );
}

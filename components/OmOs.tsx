import { MailIcon, PhoneIcon } from "@/components/icons";
import { emailHref, Eyebrow, ImageFrame, phoneHref, Section } from "@/components/shared";

const image =
  "/images/generated/om-os-technician-installation.jpg";

export default function OmOs() {
  return (
    <Section id="om-os" className="bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <ImageFrame src={image} alt="Tekniker udfører installation i industrielt miljø" />
        <div>
          <Eyebrow>Om os</Eyebrow>
          <h2 className="mt-4 font-heading text-3xl font-bold text-deep md:text-4xl">
            LD Fugtteknik
          </h2>
          <div className="mt-5 space-y-5 text-lg leading-8 text-muted">
            <p>
              LD Fugtteknik er en specialiseret ydelse under LD Montage ApS. Vi arbejder med fugttekniske løsninger til vandværker — fra første måling til komplet anlæg med montage, indregulering og service.
            </p>
            <p>
              Vores tilgang er enkel: vi måler og dokumenterer, inden vi anbefaler en løsning. Vi sælger ikke én bestemt affugtertype — vi vælger løsning efter de faktiske forhold på det enkelte vandværk.
            </p>
            <p>
              Vi har erfaring med opmåling, projektering, rørføring, montage og indregulering af affugtningsanlæg, og vi tilbyder serviceaftaler med årsrapport til bestyrelsen.
            </p>
          </div>
          <div className="mt-6 rounded-lg border border-lblue bg-offwhite p-6">
            <p className="font-heading text-lg font-bold text-deep">LD Montage ApS</p>
            <p className="mt-2 text-muted">CVR: 46046412</p>
            <a
              href={phoneHref}
              aria-label="Ring til LD Fugtteknik på 20 40 42 06"
              className="mt-4 flex items-center gap-3 text-deep hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <PhoneIcon className="h-5 w-5" /> 20 40 42 06
            </a>
            <a
              href={emailHref}
              aria-label="Send e-mail til jakob@ldmontage.dk"
              className="mt-3 flex items-center gap-3 text-deep hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <MailIcon className="h-5 w-5" /> jakob@ldmontage.dk
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

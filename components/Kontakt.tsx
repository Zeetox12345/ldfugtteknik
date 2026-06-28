import { MailIcon, PhoneIcon } from "@/components/icons";
import { emailHref, phoneHref, Section } from "@/components/shared";

export default function Kontakt() {
  return (
    <Section id="kontakt" className="bg-mid text-white">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-3xl font-bold md:text-4xl">Kontakt os</h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
            Ring eller skriv til os. Vi svarer hurtigt og kommer gerne forbi til et uforpligtende fugtcheck.
          </p>
          <div className="mt-8 space-y-3 text-white/90">
            <p className="font-heading text-xl font-bold text-white">Jakob</p>
            <p>LD Fugtteknik / LD Montage ApS</p>
            <a
              href={phoneHref}
              aria-label="Ring til LD Fugtteknik på 20 40 42 06"
              className="flex items-center gap-3 hover:text-lblue focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <PhoneIcon className="h-5 w-5" /> 20 40 42 06
            </a>
            <a
              href={emailHref}
              aria-label="Send e-mail til jakob@ldmontage.dk"
              className="flex items-center gap-3 hover:text-lblue focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <MailIcon className="h-5 w-5" /> jakob@ldmontage.dk
            </a>
            <p>CVR: 46046412</p>
          </div>
        </div>
        <div className="grid gap-5">
          <a
            href={phoneHref}
            aria-label="Ring til LD Fugtteknik på 20 40 42 06"
            className="inline-flex items-center justify-center gap-3 rounded bg-white px-10 py-5 font-heading text-lg font-bold text-deep transition-colors hover:bg-offwhite focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <PhoneIcon className="h-6 w-6" />
            Ring: 20 40 42 06
          </a>
          <a
            href={emailHref}
            aria-label="Send e-mail til jakob@ldmontage.dk"
            className="inline-flex items-center justify-center gap-3 rounded border-2 border-white px-10 py-5 font-heading text-lg font-bold text-white transition-colors hover:bg-white hover:text-deep focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <MailIcon className="h-6 w-6" />
            Skriv en e-mail
          </a>
        </div>
      </div>
    </Section>
  );
}

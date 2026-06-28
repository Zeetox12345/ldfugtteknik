import Image from "next/image";
import { emailHref, Eyebrow, phoneHref, PrimaryLink, OutlineLink } from "@/components/shared";

const heroImage =
  "/images/generated/hero-pumpehus-water-pipes.jpg";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-deep px-5 pt-20 text-white sm:px-6 lg:px-8">
      <Image
        src={heroImage}
        alt="Industrielle vandrør i et pumpehus"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-deep/80 to-mid/65" />
      <svg className="absolute bottom-12 right-16 hidden opacity-30 lg:block" width="120" height="120" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="20" fill="none" stroke="#AED6F1" strokeWidth="2" className="ripple" style={{ animationDelay: "0s" }} />
        <circle cx="60" cy="60" r="20" fill="none" stroke="#AED6F1" strokeWidth="1.5" className="ripple" style={{ animationDelay: "1s" }} />
        <circle cx="60" cy="60" r="20" fill="none" stroke="#AED6F1" strokeWidth="1" className="ripple" style={{ animationDelay: "2s" }} />
      </svg>

      <div className="relative z-10 mx-auto w-full max-w-7xl py-24">
        <div className="max-w-3xl">
          <Eyebrow>LD Fugtteknik</Eyebrow>
          <h1 className="mt-5 font-heading text-4xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
            Fugtsikring af vandværker
          </h1>
          <p className="mt-6 text-xl font-light text-white md:text-2xl">
            Vi måler først. Vi gætter ikke.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
            Mange vandværker har en affugter — men er den tørre luft der, hvor kondensen opstår? Vi måler temperatur, dugpunkt og overfladetemperatur flere steder og leverer komplette løsninger med montage, rørføring og online styring.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <PrimaryLink href={phoneHref} ariaLabel="Ring til LD Fugtteknik på 20 40 42 06">
              Book fugtcheck
            </PrimaryLink>
            <OutlineLink href={phoneHref} ariaLabel="Ring til LD Fugtteknik på 20 40 42 06" light>
              Ring: 20 40 42 06
            </OutlineLink>
            <a
              href={emailHref}
              aria-label="Send e-mail til jakob@ldmontage.dk"
              className="sr-only"
            >
              Send e-mail
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

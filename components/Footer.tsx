import { MailIcon, PhoneIcon } from "@/components/icons";
import { emailHref, phoneHref } from "@/components/shared";

const links = [
  ["Fugtcheck", "#fugtcheck"],
  ["Komplet Anlæg", "#komplet-anlaeg"],
  ["Rørføring", "#roerforing"],
  ["Serviceaftale", "#serviceaftale"],
  ["Om Os", "#om-os"],
  ["Kontakt", "#kontakt"],
];

export default function Footer() {
  return (
    <footer className="bg-deep px-5 py-12 text-sm text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-heading text-xl font-bold text-white">LD Fugtteknik</p>
            <p className="mt-3 text-white/65">Fugtsikring af vandværker</p>
          </div>
          <nav className="grid gap-3" aria-label="Footer navigation">
            {links.map(([label, href]) => (
              <a key={href} href={href} className="text-white/75 hover:text-lblue focus:outline-none focus:ring-2 focus:ring-accent">
                {label}
              </a>
            ))}
          </nav>
          <div className="space-y-3 text-white/75">
            <a href={phoneHref} aria-label="Ring til LD Fugtteknik på 20 40 42 06" className="flex items-center gap-3 hover:text-lblue focus:outline-none focus:ring-2 focus:ring-accent">
              <PhoneIcon className="h-5 w-5" /> 20 40 42 06
            </a>
            <a href={emailHref} aria-label="Send e-mail til jakob@ldmontage.dk" className="flex items-center gap-3 hover:text-lblue focus:outline-none focus:ring-2 focus:ring-accent">
              <MailIcon className="h-5 w-5" /> jakob@ldmontage.dk
            </a>
            <p>CVR: 46046412</p>
          </div>
        </div>
        <div className="mt-10 border-t border-white/15 pt-6 text-center text-white/55">
          © 2025 LD Montage ApS — CVR 46046412 — ldfugtteknik.dk
        </div>
      </div>
    </footer>
  );
}

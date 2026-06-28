import { BellIcon, ChartIcon, DropIcon, GaugeIcon, PlugIcon, SignalIcon, ThermometerIcon, ToolIcon } from "@/components/icons";
import { Eyebrow, Section } from "@/components/shared";

const features = [
  { icon: GaugeIcon, text: "Drift/stop og alarmstatus" },
  { icon: DropIcon, text: "Relativ fugtighed og dugpunkt, aktuelt" },
  { icon: ThermometerIcon, text: "Temperatur i kritiske zoner" },
  { icon: BellIcon, text: "Filteralarm og servicepåmindelse" },
  { icon: ChartIcon, text: "Energiforbrug (ved monteret måler)" },
  { icon: PlugIcon, text: "Ekstern start/stop og potentialfri alarm" },
  { icon: SignalIcon, text: "Modbus/BACnet (ved kompatibelt udstyr)" },
  { icon: ToolIcon, text: "Månedlig fugtrapport" },
];

export default function OnlineStyring() {
  return (
    <Section id="online-styring" className="bg-offwhite">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow>Smart drift</Eyebrow>
        <h2 className="mt-4 font-heading text-3xl font-bold text-deep md:text-4xl">
          Online overvågning og alarm
        </h2>
        <p className="mt-5 text-lg leading-8 text-muted">
          Vi kan opsætte affugtningsanlægget til integration med vandværkets eksisterende styring, online overvågning eller SRO-løsning. Det giver driftspersonale og bestyrelse overblik over fugtniveau, driftstimer og alarmer.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {features.map(({ icon: Icon, text }) => (
          <div key={text} className="rounded-lg bg-white p-5 shadow-soft">
            <Icon className="h-8 w-8 text-accent" />
            <p className="mt-4 text-sm font-semibold leading-6 text-deep">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

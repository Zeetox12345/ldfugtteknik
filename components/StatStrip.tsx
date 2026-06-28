import { DropIcon, GaugeIcon, ThermometerIcon, WarningIcon } from "@/components/icons";

const stats = [
  {
    icon: ThermometerIcon,
    label: "7-18 °C",
    text: "Grundvandstemperaturen gør rørfladerne kolde hele året",
  },
  {
    icon: DropIcon,
    label: "Dugpunkt",
    text: "Kondens opstår ikke ved høj RF alene — men når røroverfladen er koldere end luftens dugpunkt",
  },
  {
    icon: GaugeIcon,
    label: "Ét målepunkt",
    text: "En fugtmåler ved affugteren viser ikke hvad der sker bag rør, ventiler og i hjørner",
  },
  {
    icon: WarningIcon,
    label: "Rust & korrosion",
    text: "Kondens over tid skader rør, ventiler, el-tavler og bygningsdele",
  },
];

export default function StatStrip() {
  return (
    <section className="bg-deep px-5 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ icon: Icon, label, text }) => (
          <div key={label} className="rounded-lg border border-white/10 bg-white/5 p-6">
            <Icon className="h-9 w-9 text-lblue" />
            <p className="mt-5 font-heading text-2xl font-bold">{label}</p>
            <p className="mt-3 leading-7 text-white/75">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

import { MapPin, Droplets, Flower, Bug, CheckCircle2 } from "lucide-react";

const features = [
  {
    icon: Droplets,
    title: "100% pura",
    description: "Sin aditivos, sin azucares agregados, sin mezclas.",
  },
  {
    icon: Flower,
    title: "Origen natural",
    description: "De flores locales de Quetzaltenango.",
  },
  {
    icon: Bug,
    title: "Produccion artesanal",
    description: "Proceso cuidadoso sin industrializacion.",
  },
  {
    icon: CheckCircle2,
    title: "Calidad constante",
    description: "Mismo estandar en cada lote.",
  },
];

export function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* About text */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground text-balance">
            Sobre nuestra miel
          </h2>
          <p className="mt-6 text-muted-foreground text-lg leading-relaxed text-pretty">
            En Finca San Miguel, ubicada en Genova Costa Cuca, Quetzaltenango,
            las abejas recolectan el nectar de flores que crecen naturalmente
            alrededor de nuestros apiarios. Trabajamos de forma artesanal, sin
            procesos industriales que alteren las propiedades naturales de la
            miel.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-muted px-5 py-2 text-sm font-medium text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            Finca San Miguel, Quetzaltenango
          </div>
        </div>

        {/* Why choose us */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-5 font-serif text-lg font-bold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

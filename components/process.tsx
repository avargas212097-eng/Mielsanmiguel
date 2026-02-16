import Image from "next/image";
import { Flower2, Hand, Package } from "lucide-react";

const steps = [
  {
    icon: Flower2,
    title: "Recoleccion natural",
    description:
      "Nuestras abejas recolectan nectar de flores silvestres que crecen naturalmente en nuestra finca.",
  },
  {
    icon: Hand,
    title: "Extraccion cuidadosa",
    description:
      "Extraemos la miel de forma artesanal, respetando el trabajo de las abejas.",
  },
  {
    icon: Package,
    title: "Envasado sin alteraciones",
    description:
      "Cada frasco se llena sin procesos industriales que puedan alterar la calidad.",
  },
];

export function Process() {
  return (
    <section id="proceso" className="py-20 md:py-28 bg-muted">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground text-balance">
            Nuestro Proceso
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            De la colmena a tu mesa
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Image */}
          <div className="flex-1 w-full max-w-lg">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/images/process.jpg"
                alt="Proceso artesanal de extraccion de miel en Finca San Miguel"
                width={600}
                height={700}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Steps */}
          <div className="flex-1 flex flex-col gap-8">
            {steps.map((step, index) => (
              <div key={step.title} className="flex gap-5">
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <step.icon className="h-5 w-5" />
                  </div>
                  {index < steps.length - 1 && (
                    <div className="mt-2 h-full w-px bg-border" />
                  )}
                </div>
                <div className="pb-8">
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-foreground">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

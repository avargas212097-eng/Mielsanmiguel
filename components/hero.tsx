import Image from "next/image";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-32">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Text content */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Finca San Miguel, Quetzaltenango
            </div>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tracking-tight text-balance">
              San Miguel
            </h1>
            <p className="mt-3 font-serif text-xl md:text-2xl text-secondary italic">
              Miel Artesanal de Guatemala
            </p>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-muted-foreground max-w-xl text-pretty">
              Producida en Finca San Miguel, donde las abejas encuentran flores
              silvestres de Genova Costa Cuca. Una miel que captura el verdadero
              sabor de Quetzaltenango. 100% pura, sin procesos industriales,
              directa a tu mesa.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href="#productos"
                className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-secondary transition-colors"
              >
                Ver nuestros productos
              </a>
              <a
                href="#proceso"
                className="inline-flex items-center justify-center rounded-full border-2 border-border px-8 py-3.5 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                Conocer nuestro proceso
              </a>
            </div>
          </div>

          {/* Hero image */}
          <div className="flex-1 flex justify-center">
            <div className="relative w-full max-w-md aspect-square">
              <div className="absolute inset-0 rounded-[2rem] bg-primary/10 rotate-3" />
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-primary/20">
                <Image
                  src="/images/hero-honey.jpg"
                  alt="Frasco de miel artesanal San Miguel sobre bandeja de madera con panal de abeja"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

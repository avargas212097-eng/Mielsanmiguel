import { Target, Eye } from "lucide-react";

export function Mission() {
  return (
    <section className="py-20 md:py-28 bg-muted">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="rounded-2xl border border-border bg-card p-10 transition-all duration-300 hover:shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-6">
              <Target className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-foreground">
              Mision
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Producir miel 100% pura manteniendo practicas artesanales que
              respetan a las abejas y el medio ambiente.
            </p>
          </div>

          {/* Vision */}
          <div className="rounded-2xl border border-border bg-card p-10 transition-all duration-300 hover:shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-6">
              <Eye className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-foreground">
              Vision
            </h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Ser reconocidos como la miel artesanal de referencia en Guatemala
              por nuestra calidad constante y transparencia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

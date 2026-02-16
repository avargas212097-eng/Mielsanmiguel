"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Es 100% miel pura?",
    answer:
      "Si, nuestra miel es completamente pura y natural. No agregamos azucares, aditivos ni conservantes. Viene directamente de nuestras colmenas en Finca San Miguel.",
  },
  {
    question: "Por que mi miel se cristaliza?",
    answer:
      "La cristalizacion es un proceso natural que indica que la miel es pura. Depende del tipo de flores y la temperatura. Puedes colocar el frasco en bano maria a temperatura baja para regresarla a su estado liquido sin alterar sus propiedades.",
  },
  {
    question: "Hacen envios?",
    answer:
      "Si, realizamos envios dentro de Guatemala. Contactanos por WhatsApp para coordinar el envio a tu ubicacion y conocer los costos de envio.",
  },
  {
    question: "Que metodos de pago aceptan?",
    answer:
      "Aceptamos transferencia bancaria, deposito y pago en efectivo contra entrega en ciertas areas. Contactanos por WhatsApp para coordinar el metodo de pago que prefieras.",
  },
  {
    question: "Cuanto tardan en entregar?",
    answer:
      "El tiempo de entrega depende de tu ubicacion. En la ciudad de Guatemala y Quetzaltenango generalmente entregamos en 2-3 dias habiles. Para otras areas, contactanos para darte un estimado.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground text-balance">
            Preguntas Frecuentes
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Todo lo que necesitas saber sobre nuestra miel
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-2xl border border-border bg-card overflow-hidden transition-all duration-300"
            >
              <button
                className="flex w-full items-center justify-between p-6 text-left"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                aria-expanded={openIndex === index}
              >
                <span className="font-serif text-lg font-semibold text-foreground pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300",
                    openIndex === index && "rotate-180"
                  )}
                />
              </button>
              <div
                className={cn(
                  "grid transition-all duration-300",
                  openIndex === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

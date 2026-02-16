import { MessageCircle, Instagram, MapPin } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/50250250506144";

const contacts = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+502 5025-0506144",
    href: WHATSAPP_LINK,
    hoverClass: "hover:border-whatsapp hover:bg-whatsapp/5",
    iconHoverClass: "group-hover:bg-whatsapp group-hover:text-whatsapp-foreground",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@mielsanmiguelgt",
    href: "https://instagram.com/mielsanmiguelgt",
    hoverClass: "hover:border-pink-400 hover:bg-pink-50",
    iconHoverClass: "group-hover:bg-pink-500 group-hover:text-card",
  },
  {
    icon: MapPin,
    label: "Ubicacion",
    value: "Finca San Miguel, Genova Costa Cuca",
    href: null,
    hoverClass: "hover:border-primary hover:bg-primary/5",
    iconHoverClass: "group-hover:bg-primary group-hover:text-primary-foreground",
  },
];

export function Contact() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-muted">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground text-balance">
            Contacto
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Estamos aqui para atenderte
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {contacts.map((contact) => {
            const Wrapper = contact.href ? "a" : "div";
            const wrapperProps = contact.href
              ? {
                  href: contact.href,
                  target: "_blank" as const,
                  rel: "noopener noreferrer",
                }
              : {};

            return (
              <Wrapper
                key={contact.label}
                {...wrapperProps}
                className={`group flex flex-col items-center text-center rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${contact.hoverClass}`}
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 ${contact.iconHoverClass}`}
                >
                  <contact.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-lg font-bold text-foreground">
                  {contact.label}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {contact.value}
                </p>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { MessageCircle } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/50250250506144";

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lg shadow-whatsapp/30 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-whatsapp/40"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}

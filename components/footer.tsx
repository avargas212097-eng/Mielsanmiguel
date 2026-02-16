const WHATSAPP_LINK = "https://wa.me/50250250506144";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <span className="font-serif text-2xl font-bold text-foreground">
              San Miguel
            </span>
            <p className="mt-2 text-sm text-muted-foreground">
              Miel artesanal de Guatemala
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="#productos"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Productos
            </a>
            <a
              href="#proceso"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Nuestro Proceso
            </a>
            <a
              href="#nosotros"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Nosotros
            </a>
            <a
              href="#contacto"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Contacto
            </a>
          </div>

          {/* Contact */}
          <div className="text-center md:text-right">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              +502 5025-0506144
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 Miel San Miguel &middot; Guatemala
          </p>
        </div>
      </div>
    </footer>
  );
}

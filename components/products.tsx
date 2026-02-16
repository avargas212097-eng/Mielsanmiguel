import Image from "next/image";
import { MessageCircle } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/50250250506144";

const products = [
  {
    name: "500ml",
    image: "/images/product-500ml.jpg",
    price: "Q65",
    description: "Presentacion practica para uso diario.",
    featured: false,
    badge: null,
    note: null,
  },
  {
    name: "750ml",
    image: "/images/product-750ml.jpg",
    price: "Q75",
    description: "Nuestra presentacion mas popular.",
    featured: true,
    badge: "Mas vendido",
    note: "Mejor relacion cantidad-precio",
  },
  {
    name: "Galon",
    image: "/images/product-galon.jpg",
    price: "Q230",
    description:
      "Mayor cantidad, mejor precio. Ideal para consumo frecuente.",
    featured: false,
    badge: null,
    note: null,
  },
];

export function Products() {
  return (
    <section id="productos" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground text-balance">
            Nuestros Productos
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Miel pura en tres presentaciones
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.name}
              className={`relative flex flex-col rounded-2xl bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                product.featured
                  ? "border-2 border-primary shadow-lg shadow-primary/10"
                  : "border border-border shadow-md"
              }`}
            >
              {product.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <span className="inline-block rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
                    {product.badge}
                  </span>
                </div>
              )}

              <div className="relative rounded-xl overflow-hidden bg-muted aspect-square mb-6">
                <Image
                  src={product.image}
                  alt={`Miel San Miguel presentacion ${product.name}`}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="font-serif text-xl font-bold text-foreground">
                {product.name}
              </h3>

              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-3xl font-bold text-primary">
                  {product.price}
                </span>
              </div>

              {product.note && (
                <p className="mt-2 text-xs font-medium text-secondary">
                  {product.note}
                </p>
              )}

              <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">
                {product.description}
              </p>

              <a
                href={`${WHATSAPP_LINK}?text=${encodeURIComponent(
                  `Hola, me interesa la miel San Miguel presentacion ${product.name} (${product.price})`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-whatsapp-foreground hover:bg-whatsapp/90 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Pedir por WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

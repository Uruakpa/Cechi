const whatsappBase = "https://wa.me/2349167486500";

const products = [
  {
    title: "Poultry",
    image:
      "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=1200&q=80",
    description: "Fresh table eggs and healthy broilers raised with quality feed and close care.",
    message: "Hello Cechi Agro, I want to order Poultry products (Eggs/Broilers).",
  },
  {
    title: "Catfish",
    image:
      "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=1200&q=80",
    description: "Farm-raised catfish available fresh or expertly dried for retail and bulk supply.",
    message: "Hello Cechi Agro, I want to order Catfish.",
  },
  {
    title: "Pig Farming",
    image:
      "https://images.unsplash.com/photo-1601654253194-260e0b6984bb?auto=format&fit=crop&w=1200&q=80",
    description: "Well-managed pig stock for reliable meat production and consistent quality.",
    message: "Hello Cechi Agro, I want to order Pig products.",
  },
  {
    title: "Seasonal Veggies",
    image:
      "https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=1200&q=80",
    description: "Seasonal vegetable crops cultivated to support healthy homes and local food markets.",
    message: "Hello Cechi Agro, I want to order Seasonal Vegetable Crops.",
  },
];

const rollerProducts = [...products, ...products];

function buildWhatsAppLink(message: string) {
  return `${whatsappBase}?text=${encodeURIComponent(message)}`;
}

export default function App() {
  return (
    <div className="bg-[#f7fbf7] text-[#163d22]">
      <header className="relative min-h-[88vh] overflow-hidden bg-[#2D5A27] text-white">
        <div className="hero-shift absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(70,161,193,0.35),transparent_45%),linear-gradient(145deg,rgba(45,90,39,1)_30%,rgba(24,66,52,0.95)_70%,rgba(122,78,46,0.88)_100%)]" />
        <div className="relative mx-auto flex min-h-[88vh] w-full max-w-6xl items-center px-6 py-16 md:px-10">
          <div className="max-w-2xl animate-fade-up">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#d4efd8]">
              Cechi Agro Ventures Limited
            </p>
            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
              Farm-Fresh Quality, From Our Soil to Your Table.
            </h1>
            <p className="mt-5 max-w-xl text-base text-[#ddf3e2] md:text-lg">
              Trusted agricultural supply from Umuaro Obingwa, Aba. We provide poultry, catfish,
              pigs, and seasonal vegetables with a strong commitment to sustainability and food
              security.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={buildWhatsAppLink("Hello Cechi Agro, I want to place an order.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-[#46a1c1] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#5db5d3]"
              >
                Order on WhatsApp
              </a>
              <a
                href="#bulk-inquiry"
                className="inline-flex items-center justify-center rounded-md border border-white/50 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                Bulk Inquiry
              </a>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="about" className="mx-auto w-full max-w-6xl px-6 py-18 md:px-10">
          <h2 className="text-3xl font-bold text-[#2D5A27] md:text-4xl">About Us</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#244833] md:text-lg">
            Rooted in Umuaro Obingwa, Aba, Abia State, Cechi Agro Ventures Limited is built around
            practical farming excellence and community impact. Our operations combine poultry,
            catfish, pig farming, and seasonal vegetables to deliver dependable food supply while
            supporting local food security and sustainable agricultural practices.
          </p>
        </section>

        <section id="products" className="overflow-hidden bg-[#ecf5ef] py-18">
          <div className="mx-auto mb-8 w-full max-w-6xl px-6 md:px-10">
            <h2 className="text-3xl font-bold text-[#2D5A27] md:text-4xl">Product Display</h2>
            <p className="mt-3 max-w-2xl text-[#315941]">
              Freshly sourced products for homes, food vendors, hotels, and wholesalers across Aba
              and beyond.
            </p>
          </div>

          <div className="roller-wrap">
            <div className="roller-track">
              {rollerProducts.map((product, index) => (
                <article
                  key={`${product.title}-${index}`}
                  className="mx-3 w-[280px] shrink-0 rounded-xl border border-[#cce0d2] bg-white p-3 shadow-sm"
                >
                  <div className="overflow-hidden rounded-lg">
                    <img
                      src={product.image}
                      alt={`${product.title} from Cechi Agro`}
                      className="h-40 w-full object-cover transition duration-500 hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-[#21452d]">{product.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3f5f4c]">{product.description}</p>
                  <a
                    href={buildWhatsAppLink(product.message)}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-[#2D5A27] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#21471e]"
                  >
                    Order via WhatsApp
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="bulk-inquiry" className="mx-auto w-full max-w-6xl px-6 py-18 md:px-10">
          <h2 className="text-3xl font-bold text-[#2D5A27] md:text-4xl">Bulk Inquiry</h2>
          <p className="mt-3 max-w-3xl text-[#315941]">
            For hotels, restaurants, caterers, and wholesalers, we offer dependable bulk supply and
            custom pricing support based on your required product and delivery schedule.
          </p>
          <a
            href={buildWhatsAppLink(
              "Hello Cechi Agro, I am making a bulk inquiry for hotel/wholesale supply."
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-md bg-[#7a4e2e] px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#684126]"
          >
            Request Bulk Pricing on WhatsApp
          </a>
        </section>

        <section id="contact" className="bg-[#dff0e6] py-18">
          <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 md:grid-cols-2 md:px-10">
            <div>
              <h2 className="text-3xl font-bold text-[#2D5A27] md:text-4xl">Contact & Location</h2>
              <p className="mt-4 text-[#2f533d]">
                <span className="block font-semibold">Address:</span>
                Umuaro Obingwa, Aba, Abia State, Nigeria
              </p>
              <p className="mt-4 text-[#2f533d]">
                <span className="block font-semibold">Phone / WhatsApp:</span>
                <a
                  href={buildWhatsAppLink("Hello Cechi Agro, I would like to make an inquiry.")}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#1e4f79] underline"
                >
                  +234 916 748 6500
                </a>
              </p>
            </div>

            <div className="rounded-xl border-2 border-dashed border-[#8bb9a1] bg-white/70 p-4">
              <div className="flex h-56 items-center justify-center rounded-lg bg-[#f2f9f5] text-center text-[#496d57]">
                Google Maps Embed Placeholder
                <br />
                (Umuaro Obingwa, Aba)
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1c3c1c] py-8 text-[#d4e8d7]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-6 md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <p className="text-lg font-semibold">Cechi Agro Ventures Limited</p>
            <p className="mt-1 text-sm">Phone: +234 916 748 6500</p>
            <p className="text-sm">Address: Umuaro Obingwa, Aba, Abia State</p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.facebook.com/share/17JA7iyXGw/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M13.5 9H16V6h-2.5C10.9 6 9 7.9 9 10.5V13H7v3h2v5h3v-5h2.4l.6-3H12v-2.5c0-.8.7-1.5 1.5-1.5Z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="4" strokeWidth="1.8" />
                <circle cx="12" cy="12" r="3.4" strokeWidth="1.8" />
                <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="X"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition hover:bg-white/10"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M18.9 4H21l-6.8 7.8L22 20h-6.2l-4.9-5.9L5.7 20H3.6l7.2-8.2L2 4h6.3l4.4 5.4L18.9 4Zm-2.2 14.5h1.7L7.3 5.4H5.5l11.2 13.1Z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

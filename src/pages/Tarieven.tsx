'use client';
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import ContactFooter from "@/components/ContactFooter";

const KINESITHERAPIE_PRIJZEN = [
  {
    title: "Courante pathologie",
    price: "€42",
    unit: "/ sessie",
    details: [
      { label: "Terugbetaling mutualiteit", value: "€19,05/sessie" },
      { label: "Jaarlijkse dossierkost", value: "€7,38 (terugbetaling €5,54)" },
    ],
  },
  {
    title: "Fa, Fb of E pathologie",
    price: "€42",
    unit: "/ sessie",
    details: [
      { label: "Terugbetaling mutualiteit", value: "€19,61/sessie" },
      { label: "Bijkomende dossierkost", value: "€33,75 (terugbetaling €25,32)" },
    ],
  },
  {
    title: "Sportmassage",
    price: "€42",
    unit: "/ 30 min",
    details: [
      { label: "60 minuten", value: "€80" },
      { label: "Terugbetaling", value: "Geen terugbetaling" },
    ],
  },
];

const SPORT_PRIJZEN = [
  { title: "Drop-in", price: "€20", unit: "/ sessie" },
  { title: "10-beurtenkaart", price: "€150", unit: "" },
  { title: "9 beurten per maand", price: "€90", unit: "/ maand" },
  { title: "15 beurten per maand", price: "€105", unit: "/ maand" },
  { title: "Unlimited", price: "€115", unit: "/ maand" },
  { title: "Open Gym", price: "€70", unit: "/ maand" },
  { title: "Personal Coaching", price: "€75", unit: "/ sessie" },
];

const PriceCard = ({ title, price, unit, details }: any) => (
  <div
    className="rounded-lg p-6 flex flex-col gap-4"
    style={{
      backgroundColor: "#1A1410",
      border: "1px solid rgba(212,146,10,0.2)",
    }}
  >
    <h3 className="text-sm font-black uppercase tracking-widest" style={{ color: "#A09080" }}>
      {title}
    </h3>
    <div className="flex items-baseline gap-2">
      <span className="text-4xl font-black" style={{ color: "#D4920A" }}>
        {price}
      </span>
      {unit && (
        <span className="text-sm" style={{ color: "#A09080" }}>
          {unit}
        </span>
      )}
    </div>
    {details && (
      <>
        <div className="w-8 h-0.5 rounded-full" style={{ backgroundColor: "#D4920A" }} />
        <div className="flex flex-col gap-2">
          {details.map((d: any) => (
            <div key={d.label}>
              <p className="text-xs font-medium" style={{ color: "#6B5C4C" }}>
                {d.label}
              </p>
              <p className="text-sm" style={{ color: "#A09080" }}>
                {d.value}
              </p>
            </div>
          ))}
        </div>
      </>
    )}
  </div>
);

const Tarieven = () => {
  return (
    <div style={{ backgroundColor: "#0D0D0D", minHeight: "100vh" }}>
      <Navbar />

      <PageHero
        eyebrow="Uprise · Haacht"
        title="TARIEVEN"
        subtitle="Transparante prijzen · Geldig vanaf 1 januari 2027"
      />

      {/* KINESITHERAPIE */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#111111" }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold tracking-[0.4em] uppercase mb-3" style={{ color: "#D4920A" }}>
            Revalidatie & Preventie
          </p>
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-10" style={{ color: "#F5F0E8" }}>
            Kinesitherapie
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {KINESITHERAPIE_PRIJZEN.map((p) => (
              <PriceCard key={p.title} {...p} />
            ))}
          </div>

          <div
            className="rounded-lg p-6 flex flex-col gap-3"
            style={{
              backgroundColor: "rgba(212,146,10,0.05)",
              border: "1px solid rgba(212,146,10,0.15)",
            }}
          >
            <p className="text-sm leading-relaxed" style={{ color: "#A09080" }}>
              ⚠️ Elk consult dat niet tijdig wordt geannuleerd (min 24u op voorhand) met een geldige reden, zal worden aangerekend.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "#A09080" }}>
              ℹ️ Alle terugbetalingstarieven kan u terugvinden bij jouw mutualiteit of via het RIZIV.
            </p>
          </div>
        </div>
      </section>

      {/* SPORT */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#0D0D0D" }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold tracking-[0.4em] uppercase mb-3" style={{ color: "#D4920A" }}>
            Training & Groepslessen
          </p>
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-10" style={{ color: "#F5F0E8" }}>
            Sport
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SPORT_PRIJZEN.map((p) => (
              <PriceCard key={p.title} {...p} details={null} />
            ))}
          </div>
        </div>
      </section>

      {/* IMPORTANT INFO */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: "#111111" }}>
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-lg p-8 md:p-12"
            style={{
              background: "linear-gradient(145deg, #1A1410 0%, #0D0D0D 100%)",
              border: "1px solid rgba(212,146,10,0.2)",
            }}
          >
            <h3 className="text-xl font-black uppercase tracking-wide mb-6" style={{ color: "#F5F0E8" }}>
              🗓️ Belangrijk
            </h3>

            <div className="space-y-5">
              <div>
                <p className="text-sm font-bold mb-2" style={{ color: "#D4920A" }}>
                  Tarieven geldig vanaf 1 januari 2027
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#A09080" }}>
                  De prijzen op deze pagina gelden voor alle nieuwe inschrijvingen en behandelingen vanaf <strong>woensdag 1 januari 2027</strong>.
                </p>
              </div>

              <div>
                <p className="text-sm font-bold mb-2" style={{ color: "#D4920A" }}>
                  Leden: sluit je jaarabonnement af vóór 31 december 2026
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "#A09080" }}>
                  Huidig leden kunnen tot en met <strong>31 december 2026</strong> via de SportBit-app een jaarabonnement afsluiten tegen de <strong>huidige tarieven</strong>. Dit abonnement is daarna een heel jaar geldig tegen dezelfde prijs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 text-center" style={{ backgroundColor: "#0D0D0D" }}>
        <p className="text-xs font-bold tracking-[0.4em] uppercase mb-4" style={{ color: "#D4920A" }}>
          Vragen?
        </p>
        <h2 className="text-3xl md:text-4xl font-black uppercase mb-8" style={{ color: "#F5F0E8" }}>
          Neem contact op
        </h2>
        <a
          href="https://book.crossuite.app/e061032e-5000-44f2-b893-35ac2ce1f967/select-treatment"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-4 text-sm font-bold tracking-[0.2em] uppercase rounded transition-all duration-300"
          style={{ backgroundColor: "#D4920A", color: "#000" }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.backgroundColor = "#E8A020")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.backgroundColor = "#D4920A")
          }
        >
          Stuur ons een bericht
        </a>
      </section>

      <ContactFooter />
    </div>
  );
};

export default Tarieven;

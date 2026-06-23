import DripDivider from "./DripDivider";

const partners = [
  "Solstice Events",
  "The Gather Studio",
  "Maple & Co. Weddings",
  "Northbridge Hotels",
  "Willow Lane Catering",
  "Petal & Pine",
];

export default function Brands() {
  return (
    <section id="brands" className="bg-cream">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <p className="text-center text-cocoa-light font-medium text-sm uppercase tracking-wide mb-8">
          Trusted by planners &amp; venues across the city
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {partners.map((name) => (
            <span
              key={name}
              className="font-display text-xl sm:text-2xl text-cocoa/35 hover:text-raspberry-dark transition-colors duration-300 cursor-default select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <DripDivider from="#FFF8F0" to="#3D1F1A" />
    </section>
  );
}

import { categories } from "../data/categories";
import DripDivider from "./DripDivider";
import { ArrowUpRight } from "lucide-react";

const accentMap = {
  raspberry: "bg-raspberry text-cream",
  gold: "bg-gold text-cocoa",
  caramel: "bg-caramel text-cocoa",
};

export default function Categories() {
  return (
    <section id="categories" className="bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-raspberry-dark font-semibold tracking-wide uppercase text-sm mb-2">
              What we bake
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-cocoa">
              Pick your occasion
            </h2>
          </div>
          <p className="text-cocoa-light max-w-sm">
            Every category is its own recipe book — built, tested and
            re-tested by our pastry team before it ever reaches you.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href="#products"
              className="group relative rounded-3xl overflow-hidden aspect-[4/5] sm:aspect-square shadow-soft"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa-deep/85 via-cocoa-deep/10 to-transparent" />

              <span
                className={`absolute top-4 left-4 text-[11px] font-bold uppercase px-2.5 py-1 rounded-full ${accentMap[cat.accent]}`}
              >
                {cat.blurb}
              </span>

              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between">
                <h3 className="font-display text-white text-lg sm:text-xl font-semibold leading-tight">
                  {cat.name}
                </h3>
                <span className="w-9 h-9 rounded-full bg-white/90 grid place-items-center shrink-0 group-hover:bg-gold transition-colors">
                  <ArrowUpRight size={17} className="text-cocoa" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
      <DripDivider from="#FFFFFF" to="#FBEADA" />
    </section>
  );
}

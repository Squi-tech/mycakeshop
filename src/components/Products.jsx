import { useState } from "react";
import { products } from "../data/products";
import DripDivider from "./DripDivider";
import { Star, Plus, Check } from "lucide-react";

const filters = ["All", "Birthday", "Wedding", "Cupcakes", "Custom", "Vegan", "Pastries"];

const badgeStyles = {
  Bestseller: "bg-raspberry text-cream",
  Premium: "bg-cocoa text-cream",
  New: "bg-gold text-cocoa",
  Vegan: "bg-emerald-600 text-cream",
};

function ProductCard({ product }) {
  const [added, setAdded] = useState(false);

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-soft hover:shadow-cake transition-shadow duration-300">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-[11px] font-bold uppercase px-2.5 py-1 rounded-full ${badgeStyles[product.badge]}`}
          >
            {product.badge}
          </span>
        )}
        {product.oldPrice && (
          <span className="absolute top-3 right-3 text-[11px] font-bold uppercase px-2.5 py-1 rounded-full bg-cream text-raspberry-dark">
            Save ${product.oldPrice - product.price}
          </span>
        )}
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-xs font-semibold text-caramel-dark uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="font-display font-semibold text-cocoa text-lg leading-snug">
          {product.name}
        </h3>

        <div className="flex items-center gap-1.5 mt-2 text-sm">
          <Star size={14} className="text-gold" fill="currentColor" strokeWidth={0} />
          <span className="font-semibold text-cocoa">{product.rating}</span>
          <span className="text-cocoa-light">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-semibold text-cocoa">
              ${product.price}
            </span>
            {product.oldPrice && (
              <span className="text-sm text-cocoa-light line-through">
                ${product.oldPrice}
              </span>
            )}
          </div>

          <button
            onClick={() => setAdded(true)}
            aria-label={`Add ${product.name} to cart`}
            className={`w-10 h-10 rounded-full grid place-items-center transition-colors duration-300 ${
              added ? "bg-emerald-600 text-cream" : "bg-cocoa text-cream hover:bg-raspberry-dark"
            }`}
          >
            {added ? <Check size={17} /> : <Plus size={17} />}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Products() {
  const [active, setActive] = useState("All");

  const visible =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <section id="products" className="bg-cream-dark">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-raspberry-dark font-semibold tracking-wide uppercase text-sm mb-2">
            Fresh from the oven
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-cocoa">
            Today's bestsellers
          </h2>
        </div>

        {/* Filter pills */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2 mb-10 justify-start sm:justify-center">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`shrink-0 px-5 py-2.5 rounded-full font-semibold text-sm transition-colors duration-200 ${
                active === f
                  ? "bg-cocoa text-cream shadow-soft"
                  : "bg-white text-cocoa-light hover:text-cocoa"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-block px-8 py-3.5 rounded-full border-2 border-cocoa/15 text-cocoa font-semibold hover:border-cocoa/40 transition-colors"
          >
            View Full Menu
          </a>
        </div>
      </div>
      <DripDivider from="#FBEADA" to="#FFFFFF" />
    </section>
  );
}

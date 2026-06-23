import { Star, Truck, Sparkles } from "lucide-react";
import DripDivider from "./DripDivider";

export default function Hero() {
  return (
    <section id="home" className="relative bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-24 grid lg:grid-cols-2 gap-12 items-center">
        {/* Copy */}
        <div className="relative z-10 text-center lg:text-left">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-raspberry-light/40 text-raspberry-dark font-semibold text-sm">
            <Sparkles size={15} /> Baked fresh, every single morning
          </span>

          <h1 className="font-display text-[2.6rem] sm:text-6xl lg:text-[3.6rem] leading-[1.05] font-semibold text-cocoa mt-6">
            Cake worth
            <span className="block italic text-raspberry">cutting in line for.</span>
          </h1>

          <p className="text-cocoa-light text-lg mt-6 max-w-md mx-auto lg:mx-0">
            Handcrafted layer cakes, cupcakes &amp; custom celebration bakes —
            made with real butter, real fruit, and zero shortcuts. Delivered
            to your door, still soft.
          </p>

          <div className="flex flex-col sm:flex-row items-center lg:items-start gap-4 mt-9 justify-center lg:justify-start">
            <a
              href="#products"
              className="px-7 py-3.5 rounded-full bg-raspberry text-cream font-semibold shadow-cake hover:bg-raspberry-dark hover:-translate-y-0.5 transition-all duration-300"
            >
              Shop the Menu
            </a>
            <a
              href="#categories"
              className="px-7 py-3.5 rounded-full border-2 border-cocoa/15 text-cocoa font-semibold hover:border-cocoa/40 transition-colors"
            >
              Design a Custom Cake
            </a>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 mt-10 text-sm text-cocoa-light">
            <div className="flex items-center gap-1.5">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <span className="font-semibold text-cocoa">4.9/5</span>
              <span>from 3,200+ orders</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck size={16} />
              <span>Same-day delivery in select cities</span>
            </div>
          </div>
        </div>

        {/* Visual */}
        <div className="relative h-[420px] sm:h-[480px] lg:h-[560px]">
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-raspberry-light/50 via-gold-light/40 to-caramel/30" />

          <img
            src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=900&auto=format&fit=crop"
            alt="Layered raspberry and cream celebration cake topped with fresh berries"
            className="absolute inset-6 sm:inset-10 w-[calc(100%-3rem)] sm:w-[calc(100%-5rem)] h-[calc(100%-3rem)] sm:h-[calc(100%-5rem)] object-cover rounded-[2rem] shadow-cake"
          />

          <div className="absolute -top-2 right-4 sm:right-10 bg-white rounded-2xl shadow-soft px-4 py-3 flex items-center gap-3 animate-float">
            <span className="w-9 h-9 rounded-full bg-gold-light grid place-items-center text-lg">🍰</span>
            <div className="text-left">
              <p className="text-xs text-cocoa-light leading-none">This week's pick</p>
              <p className="font-semibold text-cocoa text-sm leading-tight">Midnight Choc Drip</p>
            </div>
          </div>

          <div className="absolute bottom-6 -left-2 sm:left-2 bg-white rounded-2xl shadow-soft px-4 py-3 flex items-center gap-3 animate-float-slow">
            <span className="w-9 h-9 rounded-full bg-raspberry-light/60 grid place-items-center text-lg">⭐</span>
            <div className="text-left">
              <p className="font-semibold text-cocoa text-sm leading-tight">12,400+ cakes</p>
              <p className="text-xs text-cocoa-light leading-none">baked this year</p>
            </div>
          </div>
        </div>
      </div>

      <DripDivider from="#FFF8F0" to="#FFFFFF" />
    </section>
  );
}

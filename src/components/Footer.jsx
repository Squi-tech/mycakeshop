import { Cake, Instagram, Facebook, Twitter, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

const shopLinks = ["Birthday Cakes", "Wedding Cakes", "Cupcakes", "Custom Bakes", "Gift Cards"];
const helpLinks = ["Track Order", "Delivery Areas", "Allergen Info", "FAQs", "Contact Us"];

export default function Footer() {
  return (
    <footer className="bg-cocoa-deep text-cream/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        {/* Newsletter */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pb-12 mb-12 border-b border-cream/10">
          <div>
            <h3 className="font-display text-2xl text-cream font-semibold">
              Get first dibs on new flavours
            </h3>
            <p className="text-cream/50 mt-1.5">
              One email a week. No spam, just sugar.
            </p>
          </div>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full max-w-md gap-2"
          >
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full px-5 py-3.5 rounded-full bg-white/5 border border-cream/15 text-cream placeholder:text-cream/40 focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="shrink-0 w-12 h-12 rounded-full bg-raspberry grid place-items-center hover:bg-raspberry-dark transition-colors"
            >
              <ArrowRight size={18} className="text-cream" />
            </button>
          </form>
        </div>

        {/* Link grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">
          <div>
            <a href="#home" className="flex items-center gap-2 mb-4">
              <span className="w-9 h-9 rounded-full bg-raspberry grid place-items-center">
                <Cake size={17} className="text-cream" />
              </span>
              <span className="font-display text-lg font-semibold text-cream">
                Crumb&amp;Co.
              </span>
            </a>
            <p className="text-sm text-cream/50 leading-relaxed max-w-xs">
              Small-batch cakes baked daily in our city kitchen, delivered
              fresh — never frozen, never fake.
            </p>
            <div className="flex gap-3 mt-5">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="w-9 h-9 rounded-full bg-white/5 grid place-items-center hover:bg-raspberry transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-semibold text-cream mb-4">Shop</p>
            <ul className="space-y-2.5 text-sm">
              {shopLinks.map((l) => (
                <li key={l}>
                  <a href="#products" className="hover:text-gold-light transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-cream mb-4">Support</p>
            <ul className="space-y-2.5 text-sm">
              {helpLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-gold-light transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-semibold text-cream mb-4">Visit / Contact</p>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold-light" />
                <span>14 Maple Street, Riverside District</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-gold-light" />
                <span>(555) 014-2200</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={16} className="shrink-0 text-gold-light" />
                <span>hello@crumbandco.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-cream/40">
          <p>© {new Date().getFullYear()} Crumb &amp; Co. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-cream/70 transition-colors">Privacy</a>
            <a href="#" className="hover:text-cream/70 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

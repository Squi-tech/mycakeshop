import { useState } from "react";
import { Menu, X, Search, ShoppingBag, Cake } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "Categories", href: "#categories" },
  { label: "Shop", href: "#products" },
  { label: "Reviews", href: "#reviews" },
  { label: "About", href: "#brands" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-cocoa/5">
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <span className="w-10 h-10 rounded-full bg-raspberry flex items-center justify-center shadow-soft group-hover:rotate-12 transition-transform duration-300">
            <Cake size={20} className="text-cream" strokeWidth={2.2} />
          </span>
          <span className="font-display text-xl sm:text-2xl font-semibold text-cocoa tracking-tight">
            Crumb<span className="text-raspberry">&amp;</span>Co.
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-9 font-medium text-cocoa-light">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative py-2 transition-colors hover:text-raspberry-dark after:absolute after:left-0 after:-bottom-0.5 after:h-[2px] after:w-0 after:bg-raspberry after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-4">
          <button
            aria-label="Search cakes"
            className="w-10 h-10 rounded-full grid place-items-center text-cocoa hover:bg-cream-dark transition-colors"
          >
            <Search size={19} />
          </button>
          <button
            aria-label="View cart, 3 items"
            className="relative w-10 h-10 rounded-full grid place-items-center text-cocoa hover:bg-cream-dark transition-colors"
          >
            <ShoppingBag size={19} />
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gold text-[11px] font-bold text-cocoa grid place-items-center">
              3
            </span>
          </button>
          <a
            href="#products"
            className="px-5 py-2.5 rounded-full bg-cocoa text-cream font-semibold text-sm hover:bg-raspberry-dark transition-colors shadow-soft"
          >
            Order Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-cocoa p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden border-t border-cocoa/5 bg-cream overflow-hidden transition-[max-height] duration-300 ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col px-5 py-4 gap-1">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 px-2 rounded-lg font-medium text-cocoa-light hover:bg-cream-dark hover:text-raspberry-dark transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#products"
              onClick={() => setOpen(false)}
              className="block text-center px-5 py-3 rounded-full bg-cocoa text-cream font-semibold"
            >
              Order Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}

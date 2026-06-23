import { useEffect, useState } from "react";
import { Copy, Check, Clock3 } from "lucide-react";
import DripDivider from "./DripDivider";

function getNextMidnight() {
  const now = new Date();
  const next = new Date(now);
  next.setHours(24, 0, 0, 0);
  return next;
}

function useCountdown() {
  const [remaining, setRemaining] = useState(getNextMidnight() - new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(getNextMidnight() - new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const total = Math.max(0, remaining);
  const hours = String(Math.floor(total / 3600000)).padStart(2, "0");
  const minutes = String(Math.floor((total % 3600000) / 60000)).padStart(2, "0");
  const seconds = String(Math.floor((total % 60000) / 1000)).padStart(2, "0");

  return { hours, minutes, seconds };
}

export default function OfferBanner() {
  const { hours, minutes, seconds } = useCountdown();
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText("FIRSTSLICE20");
    } catch {
      /* clipboard may be unavailable in some environments */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative bg-cocoa overflow-hidden">
      <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-raspberry/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-10 w-72 h-72 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 text-gold-light font-semibold text-sm">
            First order offer
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-cream mt-5 leading-tight">
            Get 20% off your first box of sweetness
          </h2>
          <p className="text-cream/70 mt-4 max-w-md mx-auto lg:mx-0">
            Use the code at checkout. Valid on any cake, cupcake box or
            custom order over $25 — today only.
          </p>

          <div className="flex items-center gap-2 mt-6 justify-center lg:justify-start text-gold-light">
            <Clock3 size={17} />
            <span className="font-semibold text-sm">Offer resets in</span>
            <div className="flex gap-1.5 font-display font-semibold text-cream">
              <span className="bg-white/10 rounded-md px-2 py-0.5">{hours}</span>:
              <span className="bg-white/10 rounded-md px-2 py-0.5">{minutes}</span>:
              <span className="bg-white/10 rounded-md px-2 py-0.5">{seconds}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 sm:p-10 w-full max-w-sm text-center backdrop-blur-sm">
            <p className="text-cream/60 text-sm font-medium mb-3">Your code</p>
            <p className="font-display text-3xl sm:text-4xl font-bold text-gold-light tracking-widest mb-6">
              FIRSTSLICE20
            </p>
            <button
              onClick={copyCode}
              className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold transition-colors duration-300 ${
                copied ? "bg-emerald-600 text-cream" : "bg-raspberry text-cream hover:bg-raspberry-dark"
              }`}
            >
              {copied ? <Check size={17} /> : <Copy size={17} />}
              {copied ? "Copied!" : "Copy Code"}
            </button>
          </div>
        </div>
      </div>
      <DripDivider from="#3D1F1A" to="#2A1310" />
    </section>
  );
}

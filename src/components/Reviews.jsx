import { useState } from "react";
import { reviews } from "../data/reviews";
import DripDivider from "./DripDivider";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Reviews() {
  const [index, setIndex] = useState(0);

  const visibleCount = 1;
  const next = () => setIndex((i) => (i + 1) % reviews.length);
  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);

  const review = reviews[index];

  return (
    <section id="reviews" className="bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-24">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-raspberry-dark font-semibold tracking-wide uppercase text-sm mb-2">
            Loved by regulars
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-cocoa">
            Stories, served with frosting
          </h2>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-center max-w-4xl mx-auto">
          {/* Avatar + nav */}
          <div className="flex lg:flex-col items-center justify-center gap-6 order-2 lg:order-1">
            <button
              onClick={prev}
              aria-label="Previous review"
              className="w-11 h-11 rounded-full border-2 border-cocoa/10 grid place-items-center text-cocoa hover:border-raspberry hover:text-raspberry-dark transition-colors"
            >
              <ChevronLeft size={19} />
            </button>

            <img
              src={review.avatar}
              alt={review.name}
              className="w-20 h-20 rounded-full object-cover shadow-cake ring-4 ring-cream"
            />

            <button
              onClick={next}
              aria-label="Next review"
              className="w-11 h-11 rounded-full border-2 border-cocoa/10 grid place-items-center text-cocoa hover:border-raspberry hover:text-raspberry-dark transition-colors"
            >
              <ChevronRight size={19} />
            </button>
          </div>

          {/* Quote card */}
          <div className="relative bg-cream rounded-3xl p-8 sm:p-10 shadow-soft order-1 lg:order-2">
            <Quote className="absolute top-6 right-7 text-raspberry-light" size={36} />
            <div className="flex text-gold mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < review.rating ? "currentColor" : "none"}
                  strokeWidth={i < review.rating ? 0 : 1.5}
                />
              ))}
            </div>
            <p className="font-display text-lg sm:text-xl text-cocoa leading-relaxed">
              “{review.text}”
            </p>
            <div className="mt-6">
              <p className="font-semibold text-cocoa">{review.name}</p>
              <p className="text-sm text-cocoa-light">{review.role}</p>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-9">
          {reviews.map((r, i) => (
            <button
              key={r.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to review ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === index ? "w-7 bg-raspberry" : "w-2.5 bg-cocoa/15 hover:bg-cocoa/30"
              }`}
            />
          ))}
        </div>
      </div>
      <DripDivider from="#FFFFFF" to="#FFF8F0" />
    </section>
  );
}

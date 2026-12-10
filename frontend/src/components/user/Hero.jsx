import React, { useState, useEffect } from "react";
import {
  FaArrowRight,
  FaCoffee,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import hero1 from "../../assets/images/hero1.png";
import hero2 from "../../assets/images/hero2.png";
import hero3 from "../../assets/images/hero3.png";

const slides = [
  {
    image: hero1,
    badge: "100% Ethically Sourced Arabica",
    title: "Craft Your Perfect",
    highlight: "Coffee Experience",
    description:
      "Discover artisanal coffee beans hand-selected from top single-origin farms around the world. Perfectly roasted in small batches and delivered fresh directly to your door.",
  },
  {
    image: hero2,
    badge: "Freshly Roasted Coffee",
    title: "Wake Up With",
    highlight: "Premium Coffee",
    description:
      "Experience the rich aroma and unforgettable taste of freshly roasted coffee. Every cup brings quality, freshness, and perfection.",
  },
  {
    image: hero3,
    badge: "Discover Our Coffee Collection",
    title: "Every Cup Tells",
    highlight: "A Beautiful Story",
    description:
      "Explore our premium coffee beans and brewing essentials, carefully selected to make every coffee moment special.",
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="group relative flex h-[380px] w-full items-center overflow-hidden bg-slate-950 text-white sm:h-[430px] lg:h-[420px] xl:h-[500px]">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ${
            currentSlide === index
              ? "scale-100 opacity-100"
              : "pointer-events-none scale-105 opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt="Premium BrewBeans coffee"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/20" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-12">
        <div
          key={currentSlide}
          className="max-w-2xl animate-[heroContent_0.8s_ease-out]"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-orange-400 backdrop-blur-md">
            <FaCoffee />
            {slides[currentSlide].badge}
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl xl:text-6xl">
            {slides[currentSlide].title}
            <br />
            <span className="bg-gradient-to-r from-orange-400 via-amber-200 to-orange-500 bg-clip-text text-transparent">
              {slides[currentSlide].highlight}
            </span>
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
            {slides[currentSlide].description}
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <a
              href="#shop"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-orange-500"
            >
              Shop Now <FaArrowRight className="text-xs" />
            </a>

            <a
              href="#about-beans"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Discover Our Blends
            </a>
          </div>
        </div>
      </div>

      {/* Previous */}
      <button
        onClick={prevSlide}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 opacity-0 backdrop-blur-md transition group-hover:opacity-100 focus:opacity-100 hover:bg-orange-600"
      >
        <FaChevronLeft />
      </button>

      {/* Next */}
      <button
        onClick={nextSlide}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/30 opacity-0 backdrop-blur-md transition group-hover:opacity-100 focus:opacity-100 hover:bg-orange-600"
      >
        <FaChevronRight />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-500 ${
              currentSlide === index
                ? "w-8 bg-orange-500"
                : "w-2 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;

import React from "react";
import { Link } from "react-router-dom";
import { FiCoffee, FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

const AboutPage = () => {
  return (
    <section className="bg-[#fffaf5] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-5 text-center">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[3px] text-[#b77945]">
            Get To Know Us
          </p>
          <h2 className="text-2xl font-bold text-[#38251b] sm:text-3xl">
            About <span className="text-[#b77945]">BrewBeans</span>
          </h2>
        </div>

        {/* About Content */}
        <div className="grid items-stretch gap-4 md:grid-cols-2">
          {/* Image */}
          <div className="relative min-h-[260px] overflow-hidden rounded-2xl sm:min-h-[290px]">
            <img
              src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=85"
              alt="Coffee beans"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-white/95 px-3 py-2">
              <FiCoffee className="text-[#a56836]" />
              <span className="text-xs font-semibold text-[#38251b]">
                Brew Your Happiness
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center rounded-2xl border border-[#eee2d6] bg-white p-5 shadow-sm sm:p-6">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#b77945]">
              Who We Are
            </p>

            <h3 className="mb-3 text-xl font-bold leading-snug text-[#38251b] sm:text-2xl">
              More Than Just A Cup Of Coffee
            </h3>

            <p className="mb-3 text-sm leading-6 text-gray-600">
              At BrewBeans, we believe every cup of coffee tells a story. Our
              goal is to bring you quality coffee beans and machines for a
              better coffee experience.
            </p>

            <p className="mb-4 text-sm leading-6 text-gray-600">
              From carefully selected beans to quality coffee equipment, we make
              your coffee moments special.
            </p>

            <div className="mb-5 space-y-2">
              {[
                "Premium quality coffee beans",
                "Carefully selected products",
                "A better coffee experience",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <FiCheckCircle className="shrink-0 text-[#b77945]" />
                  <span className="text-xs font-medium text-gray-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/shop"
              className="flex w-fit items-center gap-2 rounded-lg bg-[#8b542e] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#684024]"
            >
              Explore Collection
              <FiArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;

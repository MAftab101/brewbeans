import React from "react";
import { FiCoffee, FiHeart, FiAward } from "react-icons/fi";

const WhyChooseUs = () => {
  const features = [
    {
      icon: <FiCoffee />,
      title: "Premium Coffee",
      description: "Quality coffee beans for your everyday brew.",
    },
    {
      icon: <FiAward />,
      title: "Quality First",
      description: "Carefully selected coffee and brewing essentials.",
    },
    {
      icon: <FiHeart />,
      title: "Made for You",
      description: "Making every coffee moment special.",
    },
  ];

  return (
    <section className="bg-[#fffaf5] px-4 pb-8 pt-3 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-orange-700">
            Why Choose Us
          </p>
          <h2 className="mt-1 text-xl font-bold text-orange-950 sm:text-2xl">
            The BrewBeans Experience
          </h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-orange-100 bg-white p-4 transition hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-xl text-orange-800">
                {feature.icon}
              </div>

              <div>
                <h3 className="text-sm font-bold text-orange-950">
                  {feature.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-stone-600">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

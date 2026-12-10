import React from "react";
import {
  FiTruck,
  FiPackage,
  FiMapPin,
  FiClock,
  FiCheckCircle,
} from "react-icons/fi";

const ShippingInformation = () => {
  const shippingSteps = [
    "Your order is confirmed after successful placement.",
    "Our team carefully prepares and packs your products.",
    "Your parcel is handed over to our delivery partner.",
    "Your order is delivered to your provided address.",
  ];

  const deliveryInfo = [
    {
      icon: <FiClock size={20} />,
      title: "Processing Time",
      description: "Orders are usually processed within 1–2 business days.",
    },
    {
      icon: <FiTruck size={20} />,
      title: "Delivery Time",
      description:
        "Delivery usually takes 3–5 business days, depending on your location.",
    },
    {
      icon: <FiMapPin size={20} />,
      title: "Delivery Areas",
      description:
        "We aim to deliver BrewBeans products across available locations in Pakistan.",
    },
    {
      icon: <FiPackage size={20} />,
      title: "Safe Packaging",
      description:
        "Every order is carefully packed to ensure your products arrive safely.",
    },
  ];

  return (
    <section className="bg-[#fffaf5] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-9 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f3e5d8] text-[#8b4513]">
            <FiTruck size={23} />
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#a66a3f]">
            BrewBeans Support
          </p>

          <h1 className="text-2xl font-bold text-[#3b2418] sm:text-3xl">
            Shipping Information
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600">
            Everything you need to know about order processing, delivery times,
            and shipping your favorite coffee products.
          </p>
        </div>

        {/* Shipping Details */}
        <div className="grid gap-4 sm:grid-cols-2">
          {deliveryInfo.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#eadbce] bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#f3e5d8] text-[#8b4513]">
                {item.icon}
              </div>

              <h2 className="mb-2 font-bold text-[#3b2418]">{item.title}</h2>

              <p className="text-sm leading-6 text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Shipping Process */}
        <div className="mt-5 rounded-2xl border border-[#eadbce] bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3e5d8] text-[#8b4513]">
              <FiPackage size={21} />
            </div>

            <h2 className="text-lg font-bold text-[#3b2418]">
              How Shipping Works
            </h2>
          </div>

          <div className="space-y-4">
            {shippingSteps.map((step, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f3e5d8] text-sm font-bold text-[#8b4513]">
                  {index + 1}
                </div>

                <p className="pt-1 text-sm leading-6 text-gray-600">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Important Information */}
        <div className="mt-5 rounded-2xl bg-[#f3e5d8] p-5">
          <h3 className="mb-2 font-semibold text-[#6b3d22]">
            Important Shipping Information
          </h3>

          <div className="space-y-2 text-sm leading-6 text-gray-700">
            <p>
              Please provide a complete and accurate delivery address and active
              contact number when placing your order.
            </p>

            <p>
              Delivery times may vary due to weather conditions, public
              holidays, or other unexpected circumstances.
            </p>

            <p>
              Additional delivery charges, if applicable, will be displayed
              during checkout.
            </p>
          </div>
        </div>

        {/* Contact */}
        <div className="mt-6 rounded-2xl bg-[#4b2e1f] px-5 py-7 text-center text-white">
          <h2 className="text-lg font-bold">Questions About Your Delivery?</h2>

          <p className="mt-2 text-sm text-white/80">
            Our support team is here to help you with shipping and order-related
            questions.
          </p>

          <a
            href="/contact"
            className="mt-4 inline-block rounded-lg bg-[#d6a16c] px-5 py-2.5 text-sm font-semibold text-[#3b2418] transition hover:bg-[#e5b987]"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default ShippingInformation;

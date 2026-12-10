import React, { useState } from "react";
import { FiChevronDown, FiChevronUp, FiHelpCircle } from "react-icons/fi";

const faqs = [
  {
    question: "What products can I buy from BrewBeans?",
    answer:
      "BrewBeans offers premium coffee beans, coffee machines, and accessories to make your coffee experience better.",
  },
  {
    question: "How can I place an order?",
    answer:
      "Browse our products, select your favourite item, click Buy Now, enter your details, and confirm your order.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We offer Cash on Delivery and supported online payment methods. Available options are displayed during checkout.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Delivery usually takes 3–5 working days, depending on your location and order availability.",
  },
  {
    question: "Can I cancel or change my order?",
    answer:
      "Please contact our support team as soon as possible. Changes or cancellations depend on your order status.",
  },
  {
    question: "How can I track my order?",
    answer:
      "You can check your order status through your account or contact our support team for assistance.",
  },
  {
    question: "Are your coffee beans fresh?",
    answer:
      "We aim to provide quality coffee beans with proper packaging so you can enjoy a fresh coffee experience.",
  },
  {
    question: "How can I contact BrewBeans?",
    answer:
      "You can reach us through the Contact Us page or the support details provided on our website.",
  },
];

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-[#fffaf5] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#f3e5d8] text-[#8b4513]">
            <FiHelpCircle size={22} />
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#a66a3f]">
            Need Help?
          </p>

          <h2 className="text-2xl font-bold text-[#3b2418] sm:text-3xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            Find answers to common questions about BrewBeans.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-[#eadbce] bg-white shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
                className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition-colors hover:bg-[#fffaf5] sm:px-5"
              >
                <span className="text-sm font-semibold text-[#3b2418] sm:text-base">
                  {faq.question}
                </span>

                <span className="shrink-0 text-[#9a5b32]">
                  {activeIndex === index ? (
                    <FiChevronUp size={20} />
                  ) : (
                    <FiChevronDown size={20} />
                  )}
                </span>
              </button>

              {activeIndex === index && (
                <div className="border-t border-[#f0e5dc] px-4 py-3 sm:px-5">
                  <p className="text-sm leading-6 text-gray-600">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQs;

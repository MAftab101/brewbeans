import React from "react";
import {
  FiPackage,
  FiCreditCard,
  FiCheckCircle,
  FiRefreshCw,
} from "react-icons/fi";

const ReturnsRefunds = () => {
  const returnConditions = [
    "Products must be unused and in their original condition.",
    "Original packaging and accessories should be included.",
    "Damaged or incorrect products should be reported to our support team.",
    "Return requests must be submitted within the allowed return period.",
  ];

  const refundSteps = [
    "Submit a refund request with your order number.",
    "Our team will review and verify your request.",
    "Once approved, your refund will be processed.",
    "The refund will be issued through the applicable payment method.",
  ];

  return (
    <section className="bg-[#fffaf5] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-9 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#f3e5d8] text-[#8b4513]">
            <FiRefreshCw size={23} />
          </div>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#a66a3f]">
            BrewBeans Support
          </p>

          <h1 className="text-2xl font-bold text-[#3b2418] sm:text-3xl">
            Returns & Refunds
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-600">
            Your satisfaction matters to us. Learn about our return guidelines
            and refund process before placing an order.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {/* Return Policy */}
          <div className="rounded-2xl border border-[#eadbce] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3e5d8] text-[#8b4513]">
                <FiPackage size={21} />
              </div>

              <h2 className="text-lg font-bold text-[#3b2418]">
                Return Policy
              </h2>
            </div>

            <p className="mb-5 text-sm leading-6 text-gray-600">
              If you receive a damaged, defective, or incorrect product, you can
              contact our support team to request a return.
            </p>

            <h3 className="mb-3 text-sm font-semibold text-[#3b2418]">
              Return Conditions
            </h3>

            <div className="space-y-3">
              {returnConditions.map((item, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <FiCheckCircle
                    className="mt-1 shrink-0 text-[#9a5b32]"
                    size={16}
                  />
                  <p className="text-sm leading-6 text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Refund Policy */}
          <div className="rounded-2xl border border-[#eadbce] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3e5d8] text-[#8b4513]">
                <FiCreditCard size={21} />
              </div>

              <h2 className="text-lg font-bold text-[#3b2418]">
                Refund Policy
              </h2>
            </div>

            <p className="mb-5 text-sm leading-6 text-gray-600">
              Approved refund requests will be processed after our team reviews
              the order and verifies the issue.
            </p>

            <h3 className="mb-3 text-sm font-semibold text-[#3b2418]">
              Refund Process
            </h3>

            <div className="space-y-3">
              {refundSteps.map((item, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <FiCheckCircle
                    className="mt-1 shrink-0 text-[#9a5b32]"
                    size={16}
                  />
                  <p className="text-sm leading-6 text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="mt-5 rounded-2xl bg-[#f3e5d8] p-5">
          <h3 className="mb-2 font-semibold text-[#6b3d22]">
            Important Information
          </h3>

          <p className="text-sm leading-6 text-gray-700">
            Refund processing time may depend on your payment provider and bank.
            For Cash on Delivery orders, please contact our support team to
            arrange the refund.
          </p>
        </div>

        {/* Contact */}
        <div className="mt-6 rounded-2xl bg-[#4b2e1f] px-5 py-7 text-center text-white">
          <h2 className="text-lg font-bold">Need Help With Your Order?</h2>

          <p className="mt-2 text-sm text-white/80">
            Contact our support team for return or refund assistance.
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

export default ReturnsRefunds;

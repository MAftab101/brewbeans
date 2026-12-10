import React from "react";
import { Link } from "react-router-dom";

const TermsAndPolicies = () => {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-orange-950 px-4 py-12 text-center text-white sm:py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold sm:text-4xl">Terms & Conditions</h1>
          <p className="mt-3 text-sm leading-6 text-orange-100">
            Please read our store policies before placing an order.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        <p className="mb-8 text-sm text-stone-500">
          Last updated: October 22, 2026
        </p>

        <div className="space-y-8 text-sm leading-7 text-stone-600">
          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              1. General Terms
            </h2>
            <p>
              Welcome to YourStore. By accessing or using our website, you agree
              to these Terms and Conditions. If you do not agree with these
              terms, please discontinue using our services.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              2. Products and Pricing
            </h2>
            <p>
              We aim to display accurate product descriptions, images, prices,
              and availability. Prices and product details may change without
              prior notice. If an order cannot be fulfilled, we will contact you
              regarding the available options.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              3. Orders and Cancellations
            </h2>
            <p>
              Please ensure your order details, contact number, and delivery
              address are correct before checkout. Orders are subject to
              availability and confirmation. If cancellation is requested,
              eligibility will depend on the order status and our applicable
              cancellation policy.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              4. Payments
            </h2>
            <p>
              We offer the payment methods displayed during checkout. Orders may
              require successful payment or confirmation before processing. Cash
              on Delivery is available only when offered as a checkout option.
              Payment issues should be reported to our support team.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              5. Shipping and Delivery
            </h2>
            <p>
              We aim to deliver orders within the estimated timeframe shown
              during checkout or communicated after purchase. Delivery times may
              vary depending on location, courier availability, and unforeseen
              circumstances. Any applicable shipping charges will be
              communicated before order confirmation.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              6. Returns and Refunds
            </h2>
            <p>
              If you receive a damaged, defective, or incorrect product, please
              contact our support team. Returns and refunds are subject to our
              actual return policy, product eligibility, and applicable law. Any
              return deadlines, conditions, and refund processing times should
              be confirmed through our official support channels.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              7. Customer Accounts
            </h2>
            <p>
              You are responsible for providing accurate account information and
              keeping your login credentials secure. Please notify us if you
              suspect unauthorized access to your account. We may restrict
              access where there is suspected fraud, misuse, or a violation of
              these terms, subject to applicable law.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              8. Acceptable Use
            </h2>
            <p>
              You agree not to use our website for unlawful activities, attempt
              unauthorized access, disrupt website operations, or submit
              fraudulent orders. We reserve the right to take appropriate action
              against misuse of our services.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              9. Privacy
            </h2>
            <p>
              Your personal information is handled according to our Privacy
              Policy. Please review it to understand how information may be
              collected, used, and shared when you use our website.
            </p>
            <Link
              to="/privacy-policy"
              className="mt-2 inline-block font-semibold text-orange-700 underline underline-offset-4 hover:text-orange-900"
            >
              Read our Privacy Policy
            </Link>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              10. Changes to These Terms
            </h2>
            <p>
              We may update these terms when our services, business practices,
              or legal requirements change. The latest version will be published
              on this page with an updated revision date.
            </p>
          </div>

          <div className="border-t border-orange-100 pt-6">
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              11. Contact Us
            </h2>
            <p>
              If you have questions about these terms, an order, a payment, or a
              return, please contact our support team through our Contact Us
              page.
            </p>
            <Link
              to="/contact"
              className="mt-2 inline-block font-semibold text-orange-700 underline underline-offset-4 hover:text-orange-900"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TermsAndPolicies;

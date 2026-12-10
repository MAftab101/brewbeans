import React from "react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-orange-950 px-4 py-12 text-center text-white sm:py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold sm:text-4xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-orange-100">
            Your privacy matters to us. Learn how we handle your information.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-10 sm:px-8 sm:py-14">
        <p className="mb-8 text-sm text-stone-500">
          Last updated: October 22, 2026
        </p>

        <div className="space-y-8 text-sm leading-7 text-stone-600">
          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              1. Introduction
            </h2>
            <p>
              Welcome to YourStore. We respect your privacy and are committed to
              handling your personal information responsibly. This policy
              explains what information we collect, how we use it, and how we
              protect it when you visit our website or place an order.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              2. Information We Collect
            </h2>
            <p>
              When you create an account or place an order, we may collect your
              name, email address, phone number, delivery address, and order
              details. We may also collect information you provide when
              contacting customer support.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              3. How We Use Your Information
            </h2>
            <p>
              We use your information to process orders, arrange deliveries,
              manage your account, send order updates, respond to inquiries,
              improve our services, and help prevent fraudulent activity.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              4. Payments and Data Security
            </h2>
            <p>
              Payments may be processed through third-party payment providers.
              Your payment information may be handled according to their privacy
              and security practices. We take reasonable steps to protect
              customer information from unauthorized access, but no online
              system can guarantee complete security.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              5. Cookies
            </h2>
            <p>
              Our website may use cookies or similar technologies to support
              essential features, remember shopping cart activity, and improve
              your browsing experience. You can manage cookies through your
              browser settings.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              6. Sharing Your Information
            </h2>
            <p>
              We may share necessary information with delivery companies,
              payment providers, and service partners to complete your orders
              and operate our store. Information may also be disclosed when
              required by applicable law.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              7. Your Privacy Rights
            </h2>
            <p>
              You may contact us to request access to, correction of, or
              deletion of your personal information, subject to applicable legal
              and record-keeping requirements. You should also keep your account
              password confidential.
            </p>
          </div>

          <div>
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              8. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy when our business practices or
              legal requirements change. Any updated version will be published
              on this page with a revised update date.
            </p>
          </div>

          <div className="border-t border-orange-100 pt-6">
            <h2 className="mb-2 text-lg font-bold text-orange-950">
              9. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy or how your
              information is handled, please contact our support team through
              our{" "}
              <Link
                to="/contact"
                className="font-semibold text-orange-700 underline underline-offset-4 hover:text-orange-900"
              >
                Contact Us
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;

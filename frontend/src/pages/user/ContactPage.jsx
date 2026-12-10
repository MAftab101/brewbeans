import React from "react";
import ContactContent from "../../components/user/ContactContent";
import ContactForm from "../../components/user/ContactForm";

const ContactPage = () => {
  return (
    <>
      <main className="min-h-screen bg-[#fffaf5] px-4 py-4 sm:px-3 lg:px-4 lg:py-8">
        <div className="mx-auto max-w-7xl">
          {/* Page Heading */}
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-700">
              We'd Love To Hear From You
            </span>

            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-orange-950 sm:text-4xl">
              Contact Us
            </h1>

            <p className="mt-4 text-sm leading-7 text-stone-600 sm:text-base">
              Have questions or need assistance? Get in touch with our team.
              We're always happy to help.
            </p>
          </div>

          {/* Contact Layout */}
          <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-8">
            <ContactContent />
            <ContactForm />
          </div>
        </div>
      </main>
    </>
  );
};

export default ContactPage;

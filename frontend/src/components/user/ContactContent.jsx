import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

const contactDetails = [
  {
    icon: FaEnvelope,
    title: "Email Us",
    value: "support@yourstore.com",
    href: "mailto:support@yourstore.com",
  },
  {
    icon: FaPhoneAlt,
    title: "Call Us",
    value: "+92 300 1234567",
    href: "tel:+923001234567",
  },
  {
    icon: FaMapMarkerAlt,
    title: "Visit Us",
    value: "Rawalpindi, Pakistan",
    href: null,
  },
  {
    icon: FaClock,
    title: "Working Hours",
    value: "Mon – Sat: 9 AM – 6 PM",
    href: null,
  },
];

const ContactContent = () => {
  return (
    <div className="flex h-full w-full flex-col rounded-2xl bg-orange-50 p-4 sm:p-5">
      {/* Heading */}
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-700">
          Contact Information
        </span>

        <h2 className="mt-1.5 text-2xl font-extrabold leading-tight text-orange-950 sm:text-3xl">
          Let's Talk About
          <span className="block text-orange-800">Your Needs.</span>
        </h2>

        <p className="mt-2 text-xs leading-5 text-stone-600">
          Have questions about our products or orders? We're always happy to
          help.
        </p>
      </div>

      {/* Contact Details */}
      <div className="space-y-2.5">
        {contactDetails.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center gap-3 rounded-xl border border-orange-100 bg-white p-2.5 transition hover:border-orange-300"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-900">
                <Icon size={15} />
              </div>

              <div className="min-w-0">
                <h3 className="text-xs font-bold text-orange-950">
                  {item.title}
                </h3>

                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-0.5 block wrap-break-words text-xs text-orange-800 hover:text-orange-600"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-0.5 wrap-break-words text-xs text-orange-800">
                    {item.value}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Message */}
      <div className="mt-3 rounded-xl bg-orange-950 p-3 text-white">
        <h3 className="text-xs font-bold">✦ We're Here to Help!</h3>

        <p className="mt-1 text-xs leading-5 text-orange-100/80">
          Reach out to us and we'll get back to you as soon as possible.
        </p>
      </div>
    </div>
  );
};

export default ContactContent;

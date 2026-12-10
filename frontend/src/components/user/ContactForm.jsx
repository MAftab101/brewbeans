import { useState } from "react";
import { FaUser, FaEnvelope, FaTag, FaCommentDots } from "react-icons/fa";
import { z } from "zod";
import toast from "react-hot-toast";

const contactSchema = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  subject: z.string().trim().min(3, "Subject is required"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
});

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = contactSchema.safeParse(form);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      // Connect your backend API here when ready.
      // Example:
      // await axios.post("https://brewbeans-k39m.vercel.app/contact", result.data);

      toast.success("Form validated successfully!");

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to send your message.",
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (field) =>
    `w-full rounded-lg border bg-white py-2.5 pl-10 pr-3 text-sm text-orange-950 outline-none transition focus:border-orange-700 focus:ring-2 focus:ring-orange-100 ${
      errors[field] ? "border-red-500" : "border-orange-200"
    }`;

  return (
    <div className="w-full rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
      {/* Heading */}
      <div className="mb-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-orange-700">
          Get In Touch
        </span>

        <h2 className="mt-1 text-2xl font-extrabold text-orange-950">
          Send Us a Message
        </h2>

        <p className="mt-1 text-xs leading-5 text-stone-500">
          Have a question or need help? We'd love to hear from you.
        </p>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1 block text-xs font-semibold text-orange-950"
          >
            Full Name
          </label>

          <div className="relative">
            <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-orange-800/50" />

            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              className={inputClass("name")}
            />
          </div>

          {errors.name && (
            <p className="mt-1 text-xs text-red-600">{errors.name[0]}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1 block text-xs font-semibold text-orange-950"
          >
            Email Address
          </label>

          <div className="relative">
            <FaEnvelope className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-orange-800/50" />

            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
              className={inputClass("email")}
            />
          </div>

          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email[0]}</p>
          )}
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1 block text-xs font-semibold text-orange-950"
          >
            Subject
          </label>

          <div className="relative">
            <FaTag className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs text-orange-800/50" />

            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What is your message about?"
              value={form.subject}
              onChange={handleChange}
              className={inputClass("subject")}
            />
          </div>

          {errors.subject && (
            <p className="mt-1 text-xs text-red-600">{errors.subject[0]}</p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="mb-1 block text-xs font-semibold text-orange-950"
          >
            Your Message
          </label>

          <div className="relative">
            <FaCommentDots className="absolute left-3.5 top-3 text-xs text-orange-800/50" />

            <textarea
              id="contact-message"
              name="message"
              rows={3}
              placeholder="Write your message here..."
              value={form.message}
              onChange={handleChange}
              className={`w-full resize-none rounded-lg border bg-white py-2.5 pl-10 pr-3 text-sm text-orange-950 outline-none transition focus:border-orange-700 focus:ring-2 focus:ring-orange-100 ${
                errors.message ? "border-red-500" : "border-orange-200"
              }`}
            />
          </div>

          {errors.message && (
            <p className="mt-1 text-xs text-red-600">{errors.message[0]}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-orange-900 px-5 py-3 text-sm font-bold text-white transition duration-200 hover:bg-orange-800 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Sending Message..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;

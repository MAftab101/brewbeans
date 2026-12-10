import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhone, FaLock } from "react-icons/fa";
import { HiEye, HiEyeOff } from "react-icons/hi";
import { z } from "zod";
import axios from "axios";
import toast from "react-hot-toast";

const schema = z.object({
  name: z.string().trim().min(3, "Enter at least 3 characters"),
  email: z.string().trim().email("Enter a valid email"),
  number: z.string().regex(/^\d{10,15}$/, "Enter a valid phone number"),
  password: z.string().min(8, "Minimum 8 characters required"),
});

const fields = [
  {
    name: "name",
    label: "Full Name",
    placeholder: "Your full name",
    icon: FaUser,
  },
  {
    name: "email",
    label: "Email",
    placeholder: "you@example.com",
    icon: FaEnvelope,
  },
  {
    name: "number",
    label: "Phone",
    placeholder: "923001234567",
    icon: FaPhone,
  },
];

export default function SignupForm() {
  // useNavigate must be inside component
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    number: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    const result = schema.safeParse(form);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const response = await axios.post(
        "https://brewbeans-k39m.vercel.app/register-user",
        result.data,
      );

      toast.success(response.data.message || "Account created successfully!");

      // Navigate to OTP page
      navigate("/otpverification", {
        state: {
          email: result.data.email,
        },
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed!");
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (name) =>
    `w-full rounded-lg border bg-white py-2.5 pl-10 pr-3 text-sm text-orange-950 outline-none transition focus:border-orange-700 focus:ring-2 focus:ring-orange-100 ${
      errors[name] ? "border-red-500" : "border-orange-200"
    }`;

  return (
    <div className="w-full max-w-sm">
      <div className="mb-3 text-center md:text-left">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
          Join BrewBeans
        </span>

        <h1 className="mt-2 text-3xl font-extrabold text-orange-950">
          Create account
        </h1>

        <p className="mt-1 text-sm text-stone-500">
          Your perfect coffee experience starts here.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-2">
        {fields.map(({ name, label, placeholder, icon: Icon }) => (
          <div key={name}>
            <label
              htmlFor={name}
              className="mb-1 block text-xs font-semibold text-orange-950"
            >
              {label}
            </label>

            <div className="relative">
              <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-orange-800/60" />

              <input
                id={name}
                name={name}
                type={
                  name === "email"
                    ? "email"
                    : name === "number"
                      ? "tel"
                      : "text"
                }
                placeholder={placeholder}
                value={form[name]}
                onChange={handleChange}
                autoComplete={name === "number" ? "tel" : name}
                className={inputClass(name)}
              />
            </div>

            {errors[name] && (
              <p className="mt-1 text-xs text-red-600">{errors[name][0]}</p>
            )}
          </div>
        ))}

        <div>
          <label
            htmlFor="password"
            className="mb-1 block text-xs font-semibold text-orange-950"
          >
            Password
          </label>

          <div className="relative">
            <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-orange-800/60" />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={handleChange}
              autoComplete="new-password"
              className={`${inputClass("password")} pr-10`}
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 hover:text-orange-800"
            >
              {showPassword ? <HiEyeOff size={18} /> : <HiEye size={18} />}
            </button>
          </div>

          {errors.password && (
            <p className="mt-1 text-xs text-red-600">{errors.password[0]}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-orange-900 py-3 text-sm font-bold text-white transition hover:bg-orange-800 disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-stone-600">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-bold text-orange-900 hover:text-orange-700"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

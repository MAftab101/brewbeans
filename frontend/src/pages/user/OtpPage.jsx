import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaEnvelope, FaArrowLeft } from "react-icons/fa";
import { HiOutlineShieldCheck } from "react-icons/hi";
import logo from "../../assets/images/logo.png";

const OtpPage = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const inputRefs = useRef([]);

  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email || "";

  // Countdown timer
  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  // Handle OTP input
  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle paste
  const handlePaste = (e) => {
    e.preventDefault();

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 4);

    if (!pastedValue) return;

    const newOtp = ["", "", "", ""];

    pastedValue.split("").forEach((digit, index) => {
      newOtp[index] = digit;
    });

    setOtp(newOtp);

    inputRefs.current[Math.min(pastedValue.length, 3)]?.focus();
  };

  // VERIFY OTP
  const handleVerify = async (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");

    if (!email) {
      alert("Email not found! Please register again.");
      return;
    }

    if (enteredOtp.length !== 4) {
      alert("Please enter the complete 4-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://brewbeans-k39m.vercel.app/otp-verification",
        {
          email,
          otp: enteredOtp,
        },
      );

      if (response.data.success) {
        alert("Email verified successfully! Please login.");

        // Redirect to Login Page
        navigate("/login", {
          state: { email },
          replace: true,
        });
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "OTP verification failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // RESEND OTP
  const handleResend = async () => {
    if (timer > 0 || resending) return;

    if (!email) {
      alert("Email not found!");
      return;
    }

    try {
      setResending(true);

      const response = await axios.post(
        "https://brewbeans-k39m.vercel.app/resend-otp",
        {
          email,
        },
      );

      if (response.data.success) {
        alert("New OTP sent successfully!");

        setOtp(["", "", "", ""]);
        setTimer(30);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Unable to resend OTP. Please try again.",
      );
    } finally {
      setResending(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-orange-50 p-4 sm:p-6">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-xl shadow-orange-950/10">
        {/* Header */}
        <div className="flex flex-col items-center px-6 pt-8">
          <Link to="/" className="mb-6 flex items-center gap-2">
            <img
              src={logo}
              alt="BrewBeans Logo"
              className="h-11 w-11 object-contain"
            />

            <span className="text-2xl font-extrabold text-orange-950">
              Brew Beans
            </span>
          </Link>

          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-orange-100">
            <HiOutlineShieldCheck className="text-5xl text-orange-900" />
          </div>

          <h1 className="text-2xl font-extrabold text-orange-950">
            Verify Your Email
          </h1>

          <p className="mt-2 max-w-xs text-center text-sm leading-6 text-stone-500">
            We've sent a 4-digit verification code to your email address. Please
            enter it below.
          </p>

          <div className="mt-4 flex items-center gap-2 rounded-lg bg-orange-50 px-4 py-2">
            <FaEnvelope className="text-orange-800" />

            <span className="max-w-57.5 truncate text-sm font-semibold text-orange-950">
              {email || "Email not available"}
            </span>
          </div>
        </div>

        {/* OTP Form */}
        <form onSubmit={handleVerify} className="px-6 pb-8 pt-8">
          <label className="mb-4 block text-center text-sm font-bold text-orange-950">
            Enter Your 4-Digit Code
          </label>

          <div className="flex justify-center gap-3 sm:gap-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                autoFocus={index === 0}
                className="h-14 w-14 rounded-xl border-2 border-orange-200 bg-orange-50 text-center text-2xl font-extrabold text-orange-950 outline-none transition focus:border-orange-800 focus:bg-white focus:ring-4 focus:ring-orange-100 sm:h-16 sm:w-16"
              />
            ))}
          </div>

          {/* Verify Button */}
          <button
            type="submit"
            disabled={otp.some((digit) => !digit) || loading}
            className="mt-8 w-full rounded-lg bg-orange-900 py-3.5 font-bold text-white shadow-lg shadow-orange-900/20 transition hover:bg-orange-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify Email"}
          </button>

          {/* Resend OTP */}
          <div className="mt-6 text-center">
            <p className="text-sm text-stone-500">Didn't receive the code?</p>

            <button
              type="button"
              onClick={handleResend}
              disabled={timer > 0 || resending}
              className="mt-2 text-sm font-bold text-orange-900 transition hover:text-orange-700 disabled:cursor-not-allowed disabled:text-stone-400"
            >
              {resending
                ? "Sending..."
                : timer > 0
                  ? `Resend OTP in 00:${String(timer).padStart(2, "0")}`
                  : "Resend OTP"}
            </button>
          </div>

          {/* Back to Login */}
          <div className="mt-7 border-t border-orange-100 pt-5">
            <Link
              to="/login"
              className="flex items-center justify-center gap-2 text-sm font-semibold text-stone-500 transition hover:text-orange-900"
            >
              <FaArrowLeft size={12} />
              Back to Login
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
};

export default OtpPage;

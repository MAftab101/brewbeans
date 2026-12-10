import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";

const VerifyResetOtpPage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please start the password reset process again.");
      navigate("/forgot-password");
      return;
    }

    if (!/^\d{6}$/.test(otp)) {
      return toast.error("Please enter a valid 6-digit OTP.");
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "https://brewbeans-k39m.vercel.app/verify-reset-otp",
        { email, otp },
      );

      toast.success(response.data.message);

      navigate("/reset-password", {
        state: {
          email,
          resetToken: response.data.resetToken,
        },
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "OTP verification failed.");
    } finally {
      setLoading(false);
    }
  };

  if (!email) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
        <p className="text-gray-700">Please start password reset again.</p>
        <Link to="/forgot-password" className="font-semibold text-orange-900">
          Go to Forgot Password
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-orange-50 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-2xl font-bold text-orange-950">Verify OTP</h1>

        <p className="mb-6 text-sm text-gray-600">
          Enter the six-digit OTP sent to <strong>{email}</strong>.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            placeholder="Enter 6-digit OTP"
            className="w-full rounded-xl border border-orange-200 px-4 py-3 text-center text-xl tracking-[8px] outline-none focus:border-orange-700"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-orange-950 py-3 font-semibold text-white hover:bg-orange-900 disabled:opacity-60"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm">
          <Link to="/forgot-password" className="font-semibold text-orange-900">
            Request a new OTP
          </Link>
        </p>
      </div>
    </div>
  );
};

export default VerifyResetOtpPage;

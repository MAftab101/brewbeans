import React from "react";
import logo from "../../assets/images/logo.png";
import { Link } from "react-router-dom";
import SignupForm from "../../components/user/SignupFrom";
import SignupContent from "../../components/user/SignupContent";

const SignupPage = () => {
  return (
    <>
      <main className="flex min-h-screen items-center justify-center bg-orange-50 sm:p-6">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-xl shadow-orange-950/10 md:min-h-140 md:grid-cols-2">
          <SignupContent />

          <section className="flex flex-col justify-center sm:p-3 ">
            {/* Mobile logo */}
            <Link
              to="/"
              className="mb-6 flex items-center justify-center gap-2 md:hidden"
            >
              <img
                src={logo}
                alt="BrewBeans"
                className="h-10 w-10 object-contain"
              />
              <span className="text-xl font-extrabold text-orange-950">
                Brew Beans
              </span>
            </Link>

            <div className="mx-auto w-full max-w-sm">
              <SignupForm />
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default SignupPage;

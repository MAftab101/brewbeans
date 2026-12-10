import React from "react";
import logo from "../../assets/images/logo.png";
import { Link } from "react-router-dom";
import { FaCoffee } from "react-icons/fa";
const SignupContent = () => {
  return (
    <div>
      <section className="relative hidden overflow-hidden bg-orange-950 px-3 py-2 text-orange-50 md:flex md:flex-col md:justify-between lg:p-10">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-800/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-amber-700/20 blur-3xl" />

        <Link to="/" className="relative z-10 flex items-center gap-3">
          <img
            src={logo}
            alt="BrewBeans"
            className="h-12 w-12 rounded-lg object-contain"
          />
          <span className="text-2xl font-extrabold">Brew Beans</span>
        </Link>

        <div className="relative z-10 my-12">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-orange-800 text-amber-300">
            <FaCoffee size={28} />
          </div>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
            Made for coffee lovers
          </p>

          <h2 className="text-4xl font-extrabold leading-tight">
            Every cup
            <br />
            tells a story.
          </h2>

          <p className="mt-4 max-w-xs text-sm leading-6 text-orange-200/80">
            Discover exceptional coffee beans, carefully selected and freshly
            roasted for your everyday moments.
          </p>
        </div>

        <p className="relative z-10 text-xs text-orange-200/60">
          Good coffee. Great moments.
        </p>
      </section>
    </div>
  );
};

export default SignupContent;

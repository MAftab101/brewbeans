import React from "react";
import LoginContent from "../../components/user/LoginContent";
import LoginForm from "../../components/user/LoginForm";
import logo from "../../assets/images/logo.png";
import { Link } from "react-router-dom";
const LoginPage = () => {
  return (
    <>
      <main className="flex min-h-screen items-center justify-center bg-orange-50 p-4 sm:p-6">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-xl shadow-orange-950/10 md:min-h-130 md:grid-cols-2">
          {/* Left branding component */}
          <LoginContent />

          {/* Right login form */}
          <section className="flex flex-col justify-center p-6 sm:p-8 lg:px-2 ">
            {/* Mobile logo */}
            <Link
              to="/"
              className="mb-8 flex items-center justify-center gap-2 md:hidden"
            >
              <img
                src={logo}
                alt="BrewBeans logo"
                className="h-10 w-10 object-contain"
              />

              <span className="text-xl font-extrabold text-orange-950">
                Brew Beans
              </span>
            </Link>

            <div className="mx-auto w-full max-w-sm ">
              <LoginForm />
            </div>
          </section>
        </div>
      </main>
    </>
  );
};

export default LoginPage;

import React from "react";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowUpRight,
} from "react-icons/fi";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-orange-950 text-center text-orange-100/70 lg:text-left">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-12">
        {/* Main Footer */}
        <div className="grid grid-cols-1 justify-items-center gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:justify-items-start lg:gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center lg:items-start">
            <Link
              to="/"
              className="text-2xl font-extrabold tracking-tight text-white"
            >
              Brew<span className="text-orange-400">Beans</span>
            </Link>

            <p className="mt-3 max-w-xs text-sm leading-6 text-orange-100/60">
              Discover quality coffee products at great prices. Shop your
              favorites and enjoy a premium coffee experience.
            </p>

            {/* Social Links */}
            <div className="mt-5 flex items-center justify-center gap-3 lg:justify-start">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition hover:bg-orange-800 hover:text-white"
              >
                <FiFacebook size={17} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition hover:bg-orange-800 hover:text-white"
              >
                <FiInstagram size={17} />
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition hover:bg-orange-800 hover:text-white"
              >
                <FiTwitter size={17} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-white">Quick Links</h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="transition hover:text-orange-400">
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="transition hover:text-orange-400"
                >
                  Shop Products
                </Link>
              </li>

              <li>
                <Link to="/signup" className="transition hover:text-orange-400">
                  Create Account
                </Link>
              </li>

              <li>
                <Link to="/login" className="transition hover:text-orange-400">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-white">
              Customer Support
            </h3>

            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  to="/contact"
                  className="transition hover:text-orange-400"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  to="/shipping"
                  className="transition hover:text-orange-400"
                >
                  Shipping Information
                </Link>
              </li>

              <li>
                <Link
                  to="/returns&refunds"
                  className="transition hover:text-orange-400"
                >
                  Returns & Refunds
                </Link>
              </li>

              <li>
                <Link to="/faqs" className="transition hover:text-orange-400">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="mb-4 text-sm font-bold text-white">Get in Touch</h3>

            <ul className="space-y-4 text-sm">
              <li className="flex items-center justify-center gap-3 lg:justify-start">
                <FiMail className="shrink-0 text-orange-400" />
                <a
                  href="mailto:support@yourstore.com"
                  className="hover:text-orange-400"
                >
                  support@yourstore.com
                </a>
              </li>

              <li className="flex items-center justify-center gap-3 lg:justify-start">
                <FiPhone className="shrink-0 text-orange-400" />
                <a href="tel:+923001234567" className="hover:text-orange-400">
                  +92 300 1234567
                </a>
              </li>

              <li className="flex items-center justify-center gap-3 lg:justify-start">
                <FiMapPin className="shrink-0 text-orange-400" />
                <span>Pakistan</span>
              </li>
            </ul>

            <Link
              to="/contact"
              className="mt-5 inline-flex items-center justify-center gap-2 text-sm font-semibold text-orange-400 transition hover:text-orange-300"
            >
              Contact our team
              <FiArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-xs leading-5 text-orange-100/50">
            © {new Date().getFullYear()} BrewBeans. All rights reserved.
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs">
            <Link to="/terms-and-policies" className="hover:text-orange-400">
              Terms and Policies
            </Link>

            <Link to="/privacy-policy" className="hover:text-orange-400">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

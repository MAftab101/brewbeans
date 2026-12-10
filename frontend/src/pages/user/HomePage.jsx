import React from "react";
import Navbar from "../../components/user/Navbar";
import Hero from "../../components/user/Hero";
import ContactPage from "./ContactPage";
import AboutPage from "./AboutPage";
import ProductPage from "./ProductPage";

const HomePage = () => {
  return (
    <>
      <Hero />
      <AboutPage />
      <ProductPage />
      <ContactPage />
    </>
  );
};

export default HomePage;

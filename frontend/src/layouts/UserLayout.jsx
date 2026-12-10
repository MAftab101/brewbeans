import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/user/Navbar";
import Footer from "../components/user/Footer";
import WhatsappButton from "../components/user/WhatsappButton";
import ScrollTop from "../components/user/ScrollTop";
import Marquee from "../components/user/Marquee";
import WhyChooseUs from "../components/user/WhyChooseUs";

const UserLayout = () => {
  return (
    <>
      <Navbar />
      <Marquee />

      <Outlet />

      <WhyChooseUs />
      <Footer />
      <WhatsappButton />
      <ScrollTop />
    </>
  );
};

export default UserLayout;

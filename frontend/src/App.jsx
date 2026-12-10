import { Toaster } from "react-hot-toast";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

import HomePage from "./pages/user/HomePage";
import LoginPage from "./pages/user/LoginPage";
import SignupPage from "./pages/user/SignupPage";
import ContactPage from "./pages/user/ContactPage";
import AboutPage from "./pages/user/AboutPage";
import CheckoutPage from "./pages/user/CheckoutPage";
import JobPortalPage from "./pages/user/JobPortalPage";
import OtpPage from "./pages/user/OtpPage";
import ProfilePage from "./pages/user/ProfilePage";

import TermsAndPolicies from "./components/user/TermsAndPolicies";
import PrivacyPolicy from "./components/user/PrivacyPolicy";
import UserProducts from "./components/user/UserProducts";
import FAQs from "./components/user/FAQS";
import ReturnsRefunds from "./components/user/ReturnsRefunds";
import ShippingInformation from "./components/user/ShippingInformation";

import AdminProducts from "./pages/admin/AdminProducts";
import AdminCategories from "./pages/admin/AdminCategories";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminHome from "./pages/admin/AdminHome";
import Analytics from "./pages/admin/Analytics";

import ForgotPasswordPage from "./pages/user/ForgotPasswordPage";
import VerifyResetOtpPage from "./pages/user/VerifyResetOtpPage";
import ResetPasswordPage from "./pages/user/ResetPasswordPage";
const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-right" />

        <Routes>
          {/* User Routes */}
          <Route element={<UserLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/about" element={<AboutPage />} />

            <Route path="/terms-and-policies" element={<TermsAndPolicies />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/shop" element={<UserProducts />} />

            <Route path="/checkout" element={<CheckoutPage cartItems={[]} />} />

            <Route path="/jobportal" element={<JobPortalPage />} />
            <Route path="/otpverification" element={<OtpPage />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/returns&refunds" element={<ReturnsRefunds />} />
            <Route path="/shipping" element={<ShippingInformation />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/verify-reset-otp" element={<VerifyResetOtpPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminHome />} />
            <Route path="admin-home" element={<AdminHome />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="orders" element={<AdminOrders />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;

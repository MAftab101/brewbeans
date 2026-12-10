import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../../API/axios";

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const product = location.state?.product;

  const [quantity, setQuantity] = useState(1);

  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    address: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center">
        <h2 className="text-xl font-bold">No Product Selected</h2>
        <button
          onClick={() => navigate("/products")}
          className="mt-4 rounded-lg bg-orange-800 px-5 py-2 text-sm text-white"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  const price = Number(product.price || 0);
  const stock = Number(product.stock || 0);
  const subtotal = price * quantity;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (quantity < 1 || quantity > stock) {
      setMessage("Selected quantity is not available.");
      return;
    }

    try {
      setLoading(true);

      const response = await API.post("/orders", {
        ...form,
        items: [
          {
            productId: product._id,
            quantity: Number(quantity),
          },
        ],
        paymentMethod,
      });

      setMessage(response.data.message || "Order placed successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Unable to place your order.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-[#fffaf5] px-3 py-5 sm:px-5">
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-800">
            BrewBeans
          </p>

          <h1 className="mt-1 text-2xl font-bold text-gray-900">Checkout</h1>

          <p className="mt-1 text-xs text-gray-500">
            Complete your details to place your order.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 lg:grid-cols-3">
          {/* Customer Details */}
          <div className="space-y-4 lg:col-span-2">
            <div className="rounded-xl border border-orange-100 bg-white p-4 shadow-sm">
              <h2 className="mb-4 text-base font-bold text-gray-900">
                01. Customer Information
              </h2>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  name="customerName"
                  placeholder="Full Name"
                  value={form.customerName}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-200 p-2.5 text-sm outline-none focus:border-orange-700"
                />

                <input
                  type="email"
                  name="customerEmail"
                  placeholder="Email Address"
                  value={form.customerEmail}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-200 p-2.5 text-sm outline-none focus:border-orange-700"
                />

                <input
                  type="tel"
                  name="customerPhone"
                  placeholder="Phone Number"
                  value={form.customerPhone}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-200 p-2.5 text-sm outline-none focus:border-orange-700 sm:col-span-2"
                />

                <textarea
                  name="address"
                  placeholder="Complete Delivery Address"
                  value={form.address}
                  onChange={handleChange}
                  required
                  rows="2"
                  className="w-full resize-none rounded-lg border border-gray-200 p-2.5 text-sm outline-none focus:border-orange-700 sm:col-span-2"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="rounded-xl border border-orange-100 bg-white p-4 shadow-sm">
              <h2 className="mb-3 text-base font-bold text-gray-900">
                02. Payment Method
              </h2>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition hover:border-orange-700">
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-orange-800"
                  />

                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Cash on Delivery
                    </p>
                    <p className="text-xs text-gray-500">
                      Pay when order arrives.
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition hover:border-orange-700">
                  <input
                    type="radio"
                    name="payment"
                    value="payfast"
                    checked={paymentMethod === "payfast"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-orange-800"
                  />

                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      PayFast
                    </p>
                    <p className="text-xs text-gray-500">Online payment.</p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="rounded-xl border border-orange-100 bg-white p-4 shadow-sm">
              <h2 className="mb-4 text-base font-bold text-gray-900">
                Order Summary
              </h2>

              {/* Product */}
              <div className="flex gap-3 border-b border-gray-100 pb-4">
                <img
                  src={
                    product.image ||
                    "https://placehold.co/200x200?text=BrewBeans"
                  }
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      "https://placehold.co/200x200?text=BrewBeans";
                  }}
                  className="h-20 w-20 rounded-lg bg-gray-100 object-cover"
                />

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase text-orange-800">
                    {product.category}
                  </p>

                  <h3 className="mt-1 text-sm font-bold text-gray-900">
                    {product.name}
                  </h3>

                  <p className="mt-1 text-sm font-semibold text-orange-800">
                    PKR {price.toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between border-b border-gray-100 py-4">
                <span className="text-sm font-medium text-gray-700">
                  Quantity
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="h-7 w-7 rounded-md border text-sm disabled:opacity-40"
                  >
                    -
                  </button>

                  <span className="text-sm font-bold">{quantity}</span>

                  <button
                    type="button"
                    disabled={quantity >= stock}
                    onClick={() =>
                      setQuantity((prev) => Math.min(stock, prev + 1))
                    }
                    className="h-7 w-7 rounded-md border text-sm disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price Details */}
              <div className="space-y-3 py-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-semibold">
                    PKR {subtotal.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>

                <div className="flex justify-between border-t pt-3 text-base font-bold">
                  <span>Total</span>
                  <span className="text-orange-800">
                    PKR {subtotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Place Order */}
              <button
                type="submit"
                disabled={loading || stock < 1 || quantity > stock}
                className="w-full rounded-lg bg-orange-800 py-3 text-sm font-bold text-white transition hover:bg-orange-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Processing..." : "Place Order"}
              </button>

              {message && (
                <p
                  role="status"
                  className="mt-3 text-center text-xs text-orange-800"
                >
                  {message}
                </p>
              )}

              <p className="mt-3 text-center text-[10px] text-gray-400">
                Thank you for shopping with BrewBeans.
              </p>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

export default CheckoutPage;

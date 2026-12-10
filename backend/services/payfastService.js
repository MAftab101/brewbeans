const payfastService = {
  async createPaymentSession(ordjer) {
    if (!process.env.PAYFAST_MERCHANT_ID) {
      throw new Error("PayFast merchant credentials are not configured.");
    }

    if (!process.env.PAYFAST_SECURED_KEY) {
      throw new Error("PayFast secured key is not configured.");
    }

    if (!process.env.PAYFAST_BASE_URL) {
      throw new Error("PayFast API base URL is not configured.");
    }

    if (!order?._id || !order?.totalAmount) {
      throw new Error("A valid order is required.");
    }

    // Hosted checkout / redirect API must be implemented
    // using the current integration instructions supplied
    // for your approved PayFast merchant account.
    throw new Error(
      "PayFast checkout is not configured yet. Confirm the current merchant checkout API first.",
    );
  },
};

export default payfastService;

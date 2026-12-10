import mongoose from "mongoose";
import Product from "../models/ProductModel.js";
import Order from "../models/orderModel.js";
import payfastService from "../services/payfastService.js";

export const createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, customerPhone, items, paymentMethod } =
      req.body;

    // 1. Basic validation
    if (
      !customerName?.trim() ||
      !customerEmail?.trim() ||
      !customerPhone?.trim()
    ) {
      return res.status(400).json({
        message: "Name, email and phone are required.",
      });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty.",
      });
    }

    if (!["payfast", "cod"].includes(paymentMethod)) {
      return res.status(400).json({
        message: "Invalid payment method.",
      });
    }

    // 2. Validate each product and quantity
    const orderItems = [];
    let totalAmount = 0;

    for (const item of items) {
      const { productId, quantity } = item;

      if (
        !mongoose.isValidObjectId(productId) ||
        !Number.isSafeInteger(quantity) ||
        quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid product or quantity.",
        });
      }

      const product = await Product.findOne({
        _id: productId,
        isActive: true,
      });

      if (!product) {
        return res.status(400).json({
          message: "A product was not found or is unavailable.",
        });
      }

      if (!Number.isFinite(product.price) || product.price < 0) {
        return res.status(400).json({
          message: "Invalid product price in database.",
        });
      }

      if (!Number.isSafeInteger(product.stock) || product.stock < quantity) {
        return res.status(400).json({
          message: `${product.name} does not have enough stock.`,
        });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        quantity,
        price: product.price,
      });

      totalAmount += product.price * quantity;
    }

    if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
      return res.status(400).json({
        message: "Invalid order total.",
      });
    }

    // 3. Save the order with pending payment status
    const order = await Order.create({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      customerPhone: customerPhone.trim(),
      items: orderItems,
      totalAmount,
      paymentMethod,
      paymentStatus: "pending",
      orderStatus: "pending",
    });

    // 4. Cash on Delivery
    if (paymentMethod === "cod") {
      return res.status(201).json({
        message: "Order placed successfully using Cash on Delivery.",
        orderId: order._id,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
      });
    }

    // 5. PayFast — service is not yet configured for live payments
    try {
      const payment = await payfastService.createPaymentSession(order);

      return res.status(200).json({
        orderId: order._id,
        payment,
      });
    } catch (error) {
      console.error("PayFast setup error:", error.message);

      return res.status(503).json({
        message:
          "Your order was saved, but PayFast checkout is not configured yet.",
        orderId: order._id,
        paymentStatus: order.paymentStatus,
      });
    }
  } catch (error) {
    console.error("Create order error:", error);

    return res.status(500).json({
      message: "Unable to create your order.",
    });
  }
};

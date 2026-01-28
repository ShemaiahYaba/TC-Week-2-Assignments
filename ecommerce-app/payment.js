/**
 * ASSIGNMENT 4: ESM MODULE STRUCTURE - Payment Module
 * Handles payment processing and order creation
 */

import { getCart, clearCart } from "./cart.js";
import { reduceStock } from "./products.js";

// In-memory order storage
const orders = [];
let orderIdCounter = 1;

/**
 * Calculates order totals including tax and shipping
 * @param {number} subtotal - Cart subtotal
 * @returns {object} Order calculations
 */
export const calculateOrderTotal = (subtotal) => {
  const TAX_RATE = 0.08; // 8% tax
  const SHIPPING_THRESHOLD = 50;
  const SHIPPING_COST = 5.99;

  const tax = subtotal * TAX_RATE;
  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + tax + shipping;

  return {
    subtotal: Number(subtotal.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    shipping: Number(shipping.toFixed(2)),
    total: Number(total.toFixed(2)),
    freeShipping: subtotal >= SHIPPING_THRESHOLD,
  };
};

/**
 * Validates payment information
 * @param {object} paymentInfo - Payment details
 * @returns {boolean} Validation status
 */
export const validatePayment = (paymentInfo) => {
  const { cardNumber, expiryDate, cvv, cardholderName } = paymentInfo;

  if (!cardNumber || !expiryDate || !cvv || !cardholderName) {
    throw new Error("All payment fields are required");
  }

  // Basic validation (in real app, use payment gateway)
  if (cardNumber.length < 13 || cardNumber.length > 19) {
    throw new Error("Invalid card number");
  }

  if (cvv.length < 3 || cvv.length > 4) {
    throw new Error("Invalid CVV");
  }

  return true;
};

/**
 * Processes a payment and creates an order
 * @param {string} userId - User ID
 * @param {object} paymentInfo - Payment information
 * @param {object} shippingAddress - Shipping address
 * @returns {object} Order confirmation
 */
export const processPayment = (userId, paymentInfo, shippingAddress) => {
  // Validate payment
  validatePayment(paymentInfo);

  // Get user's cart
  const cart = getCart(userId);
  const cartSummary = cart.getSummary();

  if (cartSummary.itemCount === 0) {
    throw new Error("Cart is empty");
  }

  // Calculate totals
  const orderTotals = calculateOrderTotal(cartSummary.subtotal);

  // Simulate payment processing
  const paymentStatus = simulatePaymentProcessing(
    paymentInfo,
    orderTotals.total,
  );

  if (!paymentStatus.success) {
    throw new Error(`Payment failed: ${paymentStatus.message}`);
  }

  // Reduce stock for all items
  try {
    cartSummary.items.forEach((item) => {
      reduceStock(item.productId, item.quantity);
    });
  } catch (error) {
    throw new Error(`Failed to process order: ${error.message}`);
  }

  // Create order
  const order = {
    orderId: `ORD${String(orderIdCounter++).padStart(6, "0")}`,
    userId,
    items: cartSummary.items,
    ...orderTotals,
    shippingAddress,
    paymentMethod: `Card ending in ${paymentInfo.cardNumber.slice(-4)}`,
    status: "confirmed",
    createdAt: new Date(),
    estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
  };

  orders.push(order);

  // Clear the cart
  clearCart(userId);

  return {
    success: true,
    order,
    message: "Payment successful! Your order has been placed.",
  };
};

/**
 * Simulates payment processing (mock function)
 * @param {object} paymentInfo - Payment info
 * @param {number} amount - Payment amount
 * @returns {object} Payment result
 */
const simulatePaymentProcessing = (paymentInfo, amount) => {
  // In real app, this would call a payment gateway API
  // Simulate 95% success rate
  const success = Math.random() > 0.05;

  return {
    success,
    message: success ? "Payment approved" : "Payment declined",
    transactionId: success ? `TXN${Date.now()}` : null,
    amount,
  };
};

/**
 * Gets an order by ID
 * @param {string} orderId - Order ID
 * @returns {object|null} Order or null
 */
export const getOrderById = (orderId) => {
  const order = orders.find((o) => o.orderId === orderId);
  return order ? { ...order } : null;
};

/**
 * Gets all orders for a user
 * @param {string} userId - User ID
 * @returns {Array} User's orders
 */
export const getUserOrders = (userId) => {
  return orders
    .filter((o) => o.userId === userId)
    .map((o) => ({ ...o }))
    .sort((a, b) => b.createdAt - a.createdAt);
};

/**
 * Cancels an order (if not shipped)
 * @param {string} orderId - Order ID
 * @returns {boolean} Success status
 */
export const cancelOrder = (orderId) => {
  const order = orders.find((o) => o.orderId === orderId);

  if (!order) {
    throw new Error("Order not found");
  }

  if (order.status === "shipped" || order.status === "delivered") {
    throw new Error("Cannot cancel shipped or delivered orders");
  }

  order.status = "cancelled";
  order.cancelledAt = new Date();

  return true;
};

// Default export: Payment summary
export default {
  processPayment,
  calculateOrderTotal,
  validatePayment,
  getOrderById,
  getUserOrders,
  cancelOrder,
};

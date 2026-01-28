/**
 * ASSIGNMENT 4: ESM MODULE STRUCTURE - Cart Module
 * Handles shopping cart operations
 */

import { getProductById, isProductAvailable } from "./products.js";

/**
 * ShoppingCart class to manage user cart
 */
class ShoppingCart {
  constructor(userId) {
    this.userId = userId;
    this.items = [];
    this.createdAt = new Date();
  }

  /**
   * Adds an item to the cart
   * @param {string} productId - Product ID
   * @param {number} quantity - Quantity to add
   * @returns {object} Cart status
   */
  addItem(productId, quantity = 1) {
    if (quantity < 1) {
      throw new Error("Quantity must be at least 1");
    }

    // Check product availability
    const product = getProductById(productId);
    if (!product) {
      throw new Error("Product not found");
    }

    // Check stock
    const currentQuantity = this.getItemQuantity(productId);
    const totalQuantity = currentQuantity + quantity;

    if (!isProductAvailable(productId, totalQuantity)) {
      throw new Error("Insufficient stock");
    }

    // Check if item already in cart
    const existingItem = this.items.find(
      (item) => item.productId === productId,
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        productId,
        name: product.name,
        price: product.price,
        quantity,
      });
    }

    return {
      success: true,
      itemCount: this.items.length,
      totalItems: this.getTotalItems(),
    };
  }

  /**
   * Removes an item from the cart
   * @param {string} productId - Product ID
   * @returns {boolean} Success status
   */
  removeItem(productId) {
    const index = this.items.findIndex((item) => item.productId === productId);

    if (index === -1) {
      throw new Error("Item not found in cart");
    }

    this.items.splice(index, 1);
    return true;
  }

  /**
   * Updates item quantity
   * @param {string} productId - Product ID
   * @param {number} quantity - New quantity
   * @returns {boolean} Success status
   */
  updateQuantity(productId, quantity) {
    if (quantity < 0) {
      throw new Error("Quantity cannot be negative");
    }

    if (quantity === 0) {
      return this.removeItem(productId);
    }

    if (!isProductAvailable(productId, quantity)) {
      throw new Error("Insufficient stock");
    }

    const item = this.items.find((i) => i.productId === productId);

    if (!item) {
      throw new Error("Item not found in cart");
    }

    item.quantity = quantity;
    return true;
  }

  /**
   * Gets current quantity of an item
   * @param {string} productId - Product ID
   * @returns {number} Current quantity
   */
  getItemQuantity(productId) {
    const item = this.items.find((i) => i.productId === productId);
    return item ? item.quantity : 0;
  }

  /**
   * Gets all cart items
   * @returns {Array} Cart items
   */
  getItems() {
    return [...this.items];
  }

  /**
   * Gets total number of items
   * @returns {number} Total items
   */
  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  /**
   * Calculates cart subtotal
   * @returns {number} Subtotal
   */
  getSubtotal() {
    return this.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  }

  /**
   * Clears the cart
   */
  clear() {
    this.items = [];
  }

  /**
   * Gets cart summary
   * @returns {object} Cart summary
   */
  getSummary() {
    return {
      userId: this.userId,
      itemCount: this.items.length,
      totalItems: this.getTotalItems(),
      subtotal: this.getSubtotal(),
      items: this.getItems(),
    };
  }
}

// In-memory cart storage (in real app, this would be in a database)
const carts = new Map();

/**
 * Gets or creates a cart for a user
 * @param {string} userId - User ID
 * @returns {ShoppingCart} User's cart
 */
export const getCart = (userId) => {
  if (!carts.has(userId)) {
    carts.set(userId, new ShoppingCart(userId));
  }
  return carts.get(userId);
};

/**
 * Adds item to user's cart
 * @param {string} userId - User ID
 * @param {string} productId - Product ID
 * @param {number} quantity - Quantity
 * @returns {object} Updated cart summary
 */
export const addToCart = (userId, productId, quantity = 1) => {
  const cart = getCart(userId);
  cart.addItem(productId, quantity);
  return cart.getSummary();
};

/**
 * Removes item from user's cart
 * @param {string} userId - User ID
 * @param {string} productId - Product ID
 * @returns {object} Updated cart summary
 */
export const removeFromCart = (userId, productId) => {
  const cart = getCart(userId);
  cart.removeItem(productId);
  return cart.getSummary();
};

/**
 * Updates cart item quantity
 * @param {string} userId - User ID
 * @param {string} productId - Product ID
 * @param {number} quantity - New quantity
 * @returns {object} Updated cart summary
 */
export const updateCartItem = (userId, productId, quantity) => {
  const cart = getCart(userId);
  cart.updateQuantity(productId, quantity);
  return cart.getSummary();
};

/**
 * Gets cart summary for a user
 * @param {string} userId - User ID
 * @returns {object} Cart summary
 */
export const getCartSummary = (userId) => {
  const cart = getCart(userId);
  return cart.getSummary();
};

/**
 * Clears a user's cart
 * @param {string} userId - User ID
 */
export const clearCart = (userId) => {
  const cart = getCart(userId);
  cart.clear();
};

// Named export for the class itself
export { ShoppingCart };

// Default export: Cart utilities
export default {
  getCart,
  addToCart,
  removeFromCart,
  updateCartItem,
  getCartSummary,
  clearCart,
};

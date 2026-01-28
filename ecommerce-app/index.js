/**
 * ASSIGNMENT 4: ESM MODULE STRUCTURE - Main Entry Point
 * Mini Ecommerce Application
 */

// Import from products module
import {
  getAllProducts,
  getProductById,
  searchProducts,
  getProductsByCategory,
} from "./products.js";
import productCatalog from "./products.js"; // Default import

// Import from cart module
import {
  addToCart,
  removeFromCart,
  getCartSummary,
  updateCartItem,
} from "./cart.js";
import cartUtils from "./cart.js"; // Default import

// Import from payment module
import {
  processPayment,
  calculateOrderTotal,
  getUserOrders,
  getOrderById,
} from "./payment.js";
import paymentUtils from "./payment.js"; // Default import

/**
 * Demo function to showcase the ecommerce app functionality
 */
const runDemo = () => {
  console.log("=".repeat(60));
  console.log("MINI ECOMMERCE APP DEMO");
  console.log("=".repeat(60));

  // 1. Display product catalog
  console.log("\n📦 PRODUCT CATALOG");
  console.log("-".repeat(60));
  console.log(`Total Products: ${productCatalog.totalProducts}`);
  console.log(`Categories: ${productCatalog.categories.join(", ")}`);
  console.log(
    `Total Inventory Value: $${productCatalog.totalValue.toFixed(2)}\n`,
  );

  const products = getAllProducts();
  products.forEach((p) => {
    console.log(`${p.name} - $${p.price} [Stock: ${p.stock}]`);
  });

  // 2. Search products
  console.log('\n🔍 SEARCHING FOR "shoes"');
  console.log("-".repeat(60));
  const searchResults = searchProducts("shoes");
  searchResults.forEach((p) => {
    console.log(`Found: ${p.name} - $${p.price}`);
  });

  // 3. Browse by category
  console.log("\n📱 ELECTRONICS CATEGORY");
  console.log("-".repeat(60));
  const electronics = getProductsByCategory("Electronics");
  electronics.forEach((p) => {
    console.log(`${p.name} - $${p.price}`);
  });

  // 4. Add items to cart
  console.log("\n🛒 ADDING ITEMS TO CART (User: user123)");
  console.log("-".repeat(60));

  try {
    addToCart("user123", "p1", 2); // 2x Wireless Headphones
    console.log("✓ Added 2x Wireless Headphones");

    addToCart("user123", "p2", 1); // 1x Running Shoes
    console.log("✓ Added 1x Running Shoes");

    addToCart("user123", "p4", 3); // 3x Yoga Mat
    console.log("✓ Added 3x Yoga Mat");
  } catch (error) {
    console.error(`✗ Error: ${error.message}`);
  }

  // 5. View cart
  console.log("\n🛒 CART SUMMARY");
  console.log("-".repeat(60));
  const cart = getCartSummary("user123");
  console.log(`Items in cart: ${cart.itemCount}`);
  console.log(`Total items: ${cart.totalItems}`);
  console.log(`Subtotal: $${cart.subtotal.toFixed(2)}\n`);

  cart.items.forEach((item) => {
    console.log(
      `  ${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`,
    );
  });

  // 6. Calculate order total
  console.log("\n💰 ORDER CALCULATION");
  console.log("-".repeat(60));
  const orderCalc = calculateOrderTotal(cart.subtotal);
  console.log(`Subtotal: $${orderCalc.subtotal}`);
  console.log(`Tax (8%): $${orderCalc.tax}`);
  console.log(
    `Shipping: $${orderCalc.shipping} ${orderCalc.freeShipping ? "(FREE!)" : ""}`,
  );
  console.log(`TOTAL: $${orderCalc.total}`);

  // 7. Process payment
  console.log("\n💳 PROCESSING PAYMENT");
  console.log("-".repeat(60));

  const paymentInfo = {
    cardNumber: "4532123456789012",
    expiryDate: "12/25",
    cvv: "123",
    cardholderName: "John Doe",
  };

  const shippingAddress = {
    street: "123 Main St",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: "USA",
  };

  try {
    const result = processPayment("user123", paymentInfo, shippingAddress);

    if (result.success) {
      console.log(`✓ ${result.message}`);
      console.log(`Order ID: ${result.order.orderId}`);
      console.log(`Status: ${result.order.status}`);
      console.log(
        `Estimated Delivery: ${result.order.estimatedDelivery.toDateString()}`,
      );
    }
  } catch (error) {
    console.error(`✗ Payment failed: ${error.message}`);
  }

  // 8. View order history
  console.log("\n📋 ORDER HISTORY");
  console.log("-".repeat(60));
  const orders = getUserOrders("user123");

  if (orders.length > 0) {
    orders.forEach((order) => {
      console.log(`Order ${order.orderId} - $${order.total} - ${order.status}`);
      console.log(`  Placed: ${order.createdAt.toLocaleString()}`);
      console.log(`  Items: ${order.items.length}`);
    });
  } else {
    console.log("No orders found.");
  }

  // 9. Updated product stock
  console.log("\n📦 UPDATED PRODUCT STOCK");
  console.log("-".repeat(60));
  const updatedProducts = getAllProducts();
  updatedProducts.forEach((p) => {
    if (p.id === "p1" || p.id === "p2" || p.id === "p4") {
      console.log(`${p.name} - Stock: ${p.stock}`);
    }
  });

  console.log("\n" + "=".repeat(60));
  console.log("DEMO COMPLETE");
  console.log("=".repeat(60));
};

// Run the demo
runDemo();

// Export API for external use
export {
  // Products
  getAllProducts,
  getProductById,
  searchProducts,
  getProductsByCategory,

  // Cart
  addToCart,
  removeFromCart,
  getCartSummary,
  updateCartItem,

  // Payment
  processPayment,
  calculateOrderTotal,
  getUserOrders,
  getOrderById,
};

// Default export: App info
export default {
  name: "Mini Ecommerce App",
  version: "1.0.0",
  modules: ["products", "cart", "payment"],
  description: "A modular ecommerce application built with ESM",
};

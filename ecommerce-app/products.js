/**
 * ASSIGNMENT 4: ESM MODULE STRUCTURE - Products Module
 * Handles product-related operations
 */

// In-memory product storage
const products = [
  {
    id: "p1",
    name: "Wireless Headphones",
    price: 79.99,
    category: "Electronics",
    stock: 25,
    description: "High-quality wireless headphones with noise cancellation",
  },
  {
    id: "p2",
    name: "Running Shoes",
    price: 89.99,
    category: "Sports",
    stock: 15,
    description: "Comfortable running shoes for all terrains",
  },
  {
    id: "p3",
    name: "Coffee Maker",
    price: 49.99,
    category: "Home",
    stock: 30,
    description: "Programmable coffee maker with thermal carafe",
  },
  {
    id: "p4",
    name: "Yoga Mat",
    price: 29.99,
    category: "Sports",
    stock: 50,
    description: "Non-slip yoga mat with carrying strap",
  },
  {
    id: "p5",
    name: "Laptop Stand",
    price: 39.99,
    category: "Electronics",
    stock: 0,
    description: "Adjustable aluminum laptop stand",
  },
];

/**
 * Gets all products
 * @returns {Array} All products
 */
export const getAllProducts = () => {
  return [...products]; // Return a copy to prevent mutation
};

/**
 * Gets a product by ID
 * @param {string} productId - Product ID
 * @returns {object|null} Product or null if not found
 */
export const getProductById = (productId) => {
  const product = products.find((p) => p.id === productId);
  return product ? { ...product } : null; // Return copy
};

/**
 * Gets products by category
 * @param {string} category - Category name
 * @returns {Array} Products in the category
 */
export const getProductsByCategory = (category) => {
  return products
    .filter((p) => p.category.toLowerCase() === category.toLowerCase())
    .map((p) => ({ ...p }));
};

/**
 * Checks if a product is in stock
 * @param {string} productId - Product ID
 * @param {number} quantity - Desired quantity
 * @returns {boolean} True if enough stock available
 */
export const isProductAvailable = (productId, quantity = 1) => {
  const product = products.find((p) => p.id === productId);
  return product ? product.stock >= quantity : false;
};

/**
 * Updates product stock (called by cart/payment modules)
 * @param {string} productId - Product ID
 * @param {number} quantity - Quantity to reduce
 * @returns {boolean} Success status
 */
export const reduceStock = (productId, quantity) => {
  const product = products.find((p) => p.id === productId);

  if (!product) {
    throw new Error("Product not found");
  }

  if (product.stock < quantity) {
    throw new Error("Insufficient stock");
  }

  product.stock -= quantity;
  return true;
};

/**
 * Searches products by name
 * @param {string} searchTerm - Search term
 * @returns {Array} Matching products
 */
export const searchProducts = (searchTerm) => {
  const term = searchTerm.toLowerCase();
  return products
    .filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term),
    )
    .map((p) => ({ ...p }));
};

// Default export: Product catalog summary
export default {
  totalProducts: products.length,
  categories: [...new Set(products.map((p) => p.category))],
  totalValue: products.reduce((sum, p) => sum + p.price * p.stock, 0),
};

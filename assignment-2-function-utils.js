/**
 * ASSIGNMENT 2: FUNCTION UTILITIES MODULE
 * A collection of pure, reusable utility functions
 */

/**
 * 1. Pure function: Validates and formats a price
 * @param {number} price - The price to format
 * @param {string} currency - Currency symbol (default: '$')
 * @returns {string} Formatted price string
 */
export const formatPrice = (price, currency = "$") => {
  // Parameter validation
  if (typeof price !== "number" || price < 0) {
    throw new Error("Price must be a non-negative number");
  }
  if (typeof currency !== "string") {
    throw new Error("Currency must be a string");
  }

  return `${currency}${price.toFixed(2)}`;
};

/**
 * 2. Higher-order function: Creates a discount calculator
 * This function RETURNS another function (closure)
 * @param {number} discountPercent - The discount percentage to apply
 * @returns {function} A function that calculates discounted prices
 */
export const createDiscountCalculator = (discountPercent) => {
  // Parameter validation
  if (
    typeof discountPercent !== "number" ||
    discountPercent < 0 ||
    discountPercent > 100
  ) {
    throw new Error("Discount percent must be between 0 and 100");
  }

  // Return a new function that has access to discountPercent (closure)
  return (originalPrice) => {
    if (typeof originalPrice !== "number" || originalPrice < 0) {
      throw new Error("Original price must be a non-negative number");
    }

    const discount = (originalPrice * discountPercent) / 100;
    return originalPrice - discount;
  };
};

/**
 * 3. Higher-order function: Filters and transforms array data
 * @param {Array} items - Array of items to process
 * @param {function} predicate - Function to filter items
 * @param {function} transform - Function to transform each item
 * @returns {Array} Filtered and transformed array
 */
export const filterAndTransform = (items, predicate, transform) => {
  // Parameter validation
  if (!Array.isArray(items)) {
    throw new Error("First argument must be an array");
  }
  if (typeof predicate !== "function") {
    throw new Error("Predicate must be a function");
  }
  if (typeof transform !== "function") {
    throw new Error("Transform must be a function");
  }

  return items.filter(predicate).map(transform);
};

/**
 * 4. Pure function: Calculates tax on a given amount
 * @param {number} amount - The amount to calculate tax on
 * @param {number} taxRate - Tax rate as a decimal (e.g., 0.15 for 15%)
 * @returns {object} Object with original amount, tax, and total
 */
export const calculateTax = (amount, taxRate = 0.15) => {
  // Parameter validation
  if (typeof amount !== "number" || amount < 0) {
    throw new Error("Amount must be a non-negative number");
  }
  if (typeof taxRate !== "number" || taxRate < 0 || taxRate > 1) {
    throw new Error("Tax rate must be between 0 and 1");
  }

  const tax = amount * taxRate;
  const total = amount + tax;

  return {
    amount,
    tax: Number(tax.toFixed(2)),
    total: Number(total.toFixed(2)),
  };
};

/**
 * 5. Function that returns a function: Creates a greeting function
 * @param {string} greeting - The greeting to use
 * @returns {function} A function that greets a person
 */
export const createGreeter = (greeting) => {
  // Parameter validation
  if (typeof greeting !== "string" || greeting.trim() === "") {
    throw new Error("Greeting must be a non-empty string");
  }

  // Return a function that uses the greeting
  return (name) => {
    if (typeof name !== "string" || name.trim() === "") {
      throw new Error("Name must be a non-empty string");
    }
    return `${greeting}, ${name}!`;
  };
};

// Example usage (for testing):
// const apply20PercentOff = createDiscountCalculator(20);
// console.log(apply20PercentOff(100)); // 80
//
// const sayHello = createGreeter('Hello');
// console.log(sayHello('Alice')); // "Hello, Alice!"

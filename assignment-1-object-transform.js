/**
 * ASSIGNMENT 1: OBJECT DATA TRANSFORMATION
 * Processes shop item objects and returns transformed versions
 */

/**
 * Transforms a shop item object with computed properties
 * @param {object} item - The original shop item
 * @returns {object} Transformed item (does not mutate original)
 */
export const transformShopItem = (item) => {
  // Validate input
  if (!item || typeof item !== "object") {
    throw new Error("Input must be an object");
  }

  // Destructure properties from original object
  const {
    id,
    name,
    price,
    category,
    stock,
    supplier, // Will be removed
    internalCode, // Will be removed
    ...otherProps
  } = item;

  // Validate required fields
  if (!name || typeof price !== "number" || typeof stock !== "number") {
    throw new Error("Item must have name, price, and stock properties");
  }

  // Create new object with spread syntax (immutable operation)
  const transformedItem = {
    ...otherProps,
    id,
    name,
    price,
    category,
    stock,
    // Computed property 1: Availability status
    isAvailable: stock > 0,
    // Computed property 2: Stock level category
    stockLevel:
      stock === 0
        ? "out-of-stock"
        : stock < 10
          ? "low"
          : stock < 50
            ? "medium"
            : "high",
    // Computed property 3: Formatted price
    displayPrice: `$${price.toFixed(2)}`,
    // Computed property 4: Value in inventory
    inventoryValue: Number((price * stock).toFixed(2)),
  };

  return transformedItem;
};

/**
 * Transforms multiple shop items using array methods (no loops)
 * @param {Array} items - Array of shop items
 * @returns {Array} Array of transformed items
 */
export const transformShopItems = (items) => {
  if (!Array.isArray(items)) {
    throw new Error("Input must be an array");
  }

  // Use map instead of loops
  return items.map(transformShopItem);
};

/**
 * Filters and transforms items based on criteria
 * @param {Array} items - Array of shop items
 * @param {object} criteria - Filter criteria
 * @returns {Array} Filtered and transformed items
 */
export const filterAndTransformItems = (items, criteria = {}) => {
  if (!Array.isArray(items)) {
    throw new Error("Items must be an array");
  }

  const { minPrice, maxPrice, category, inStock } = criteria;

  // Chain array methods instead of using loops
  return items
    .filter((item) => {
      // Apply filters using logical operators
      const matchesMinPrice = minPrice === undefined || item.price >= minPrice;
      const matchesMaxPrice = maxPrice === undefined || item.price <= maxPrice;
      const matchesCategory = !category || item.category === category;
      const matchesStock =
        inStock === undefined || (inStock ? item.stock > 0 : item.stock === 0);

      return (
        matchesMinPrice && matchesMaxPrice && matchesCategory && matchesStock
      );
    })
    .map(transformShopItem);
};

/**
 * Adds discount information to items
 * @param {object} item - Shop item
 * @param {number} discountPercent - Discount percentage
 * @returns {object} Item with discount info
 */
export const addDiscountInfo = (item, discountPercent = 0) => {
  if (!item || typeof item !== "object") {
    throw new Error("Item must be an object");
  }
  if (
    typeof discountPercent !== "number" ||
    discountPercent < 0 ||
    discountPercent > 100
  ) {
    throw new Error("Discount must be between 0 and 100");
  }

  const { price, ...rest } = item;

  const discountAmount = (price * discountPercent) / 100;
  const discountedPrice = price - discountAmount;

  // Return new object without mutating original
  return {
    ...rest,
    price,
    discountPercent,
    discountAmount: Number(discountAmount.toFixed(2)),
    discountedPrice: Number(discountedPrice.toFixed(2)),
    displayDiscountedPrice: `$${discountedPrice.toFixed(2)}`,
    savings: Number(discountAmount.toFixed(2)),
  };
};

// Example usage:
/*
const originalItem = {
  id: 1,
  name: 'Laptop',
  price: 999.99,
  category: 'Electronics',
  stock: 15,
  supplier: 'TechCorp', // Will be removed
  internalCode: 'LAP-001', // Will be removed
  description: 'High-performance laptop'
};

const transformed = transformShopItem(originalItem);
console.log(transformed);
// Output will include: isAvailable, stockLevel, displayPrice, inventoryValue
// And will NOT include: supplier, internalCode
*/

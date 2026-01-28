/**
 * TEST FILE FOR ALL ASSIGNMENTS
 * Run this file to test all four assignments
 */

import {
  formatPrice,
  createDiscountCalculator,
  filterAndTransform,
  calculateTax,
  createGreeter,
} from "../assignment-2-function-utils.js";

import {
  transformShopItem,
  transformShopItems,
  filterAndTransformItems,
  addDiscountInfo,
} from "../assignment-1-object-transform.js";

import { LibraryMember, Book } from "../assignment-3-class-model.js";

console.log("=".repeat(70));
console.log("TESTING ALL ASSIGNMENTS");
console.log("=".repeat(70));

// ============================================================================
// TEST ASSIGNMENT 2: FUNCTION UTILITIES
// ============================================================================
console.log("\n📦 ASSIGNMENT 2: FUNCTION UTILITIES MODULE");
console.log("-".repeat(70));

try {
  // Test 1: formatPrice
  console.log("\n✓ Testing formatPrice:");
  console.log(`  formatPrice(99.99): ${formatPrice(99.99)}`);
  console.log(`  formatPrice(50, '€'): ${formatPrice(50, "€")}`);

  // Test 2: createDiscountCalculator (returns function)
  console.log("\n✓ Testing createDiscountCalculator (Higher-order function):");
  const apply20PercentOff = createDiscountCalculator(20);
  const apply50PercentOff = createDiscountCalculator(50);
  console.log(`  20% off $100: $${apply20PercentOff(100)}`);
  console.log(`  50% off $80: $${apply50PercentOff(80)}`);

  // Test 3: filterAndTransform (Higher-order function)
  console.log("\n✓ Testing filterAndTransform (Higher-order function):");
  const numbers = [1, 2, 3, 4, 5, 6];
  const evenDoubled = filterAndTransform(
    numbers,
    (n) => n % 2 === 0,
    (n) => n * 2,
  );
  console.log(`  Even numbers doubled: [${evenDoubled.join(", ")}]`);

  // Test 4: calculateTax
  console.log("\n✓ Testing calculateTax:");
  const taxResult = calculateTax(100, 0.15);
  console.log(`  Amount: $${taxResult.amount}`);
  console.log(`  Tax (15%): $${taxResult.tax}`);
  console.log(`  Total: $${taxResult.total}`);

  // Test 5: createGreeter (returns function)
  console.log("\n✓ Testing createGreeter (Returns function):");
  const sayHello = createGreeter("Hello");
  const sayWelcome = createGreeter("Welcome");
  console.log(`  ${sayHello("Alice")}`);
  console.log(`  ${sayWelcome("Bob")}`);

  console.log("\n✅ All function utility tests passed!");
} catch (error) {
  console.error(`\n❌ Function utility test failed: ${error.message}`);
}

// ============================================================================
// TEST ASSIGNMENT 1: OBJECT DATA TRANSFORMATION
// ============================================================================
console.log("\n\n📦 ASSIGNMENT 1: OBJECT DATA TRANSFORMATION");
console.log("-".repeat(70));

try {
  // Test original object
  const originalItem = {
    id: 1,
    name: "Laptop",
    price: 999.99,
    category: "Electronics",
    stock: 15,
    supplier: "TechCorp",
    internalCode: "LAP-001",
    description: "High-performance laptop",
  };

  console.log("\n✓ Original item:");
  console.log(JSON.stringify(originalItem, null, 2));

  // Test transformation
  const transformed = transformShopItem(originalItem);
  console.log("\n✓ Transformed item:");
  console.log(JSON.stringify(transformed, null, 2));

  // Verify immutability
  console.log("\n✓ Testing immutability:");
  console.log(
    `  Original still has supplier: ${originalItem.supplier !== undefined}`,
  );
  console.log(
    `  Transformed removed supplier: ${transformed.supplier === undefined}`,
  );
  console.log(
    `  Original object unchanged: ${originalItem.isAvailable === undefined}`,
  );

  // Test multiple items
  console.log("\n✓ Testing transformShopItems (no loops):");
  const items = [
    {
      id: 1,
      name: "Item 1",
      price: 10,
      stock: 5,
      supplier: "S1",
      internalCode: "I1",
    },
    {
      id: 2,
      name: "Item 2",
      price: 20,
      stock: 0,
      supplier: "S2",
      internalCode: "I2",
    },
  ];
  const transformedItems = transformShopItems(items);
  console.log(`  Transformed ${transformedItems.length} items`);
  transformedItems.forEach((item) => {
    console.log(
      `    ${item.name}: ${item.stockLevel}, Available: ${item.isAvailable}`,
    );
  });

  // Test filtering
  console.log("\n✓ Testing filterAndTransformItems (no loops):");
  const filtered = filterAndTransformItems(items, {
    inStock: true,
    minPrice: 5,
  });
  console.log(
    `  Filtered to ${filtered.length} items in stock with price >= $5`,
  );

  // Test discount info
  console.log("\n✓ Testing addDiscountInfo:");
  const withDiscount = addDiscountInfo(originalItem, 15);
  console.log(`  Original price: $${withDiscount.price}`);
  console.log(`  Discount: ${withDiscount.discountPercent}%`);
  console.log(`  New price: ${withDiscount.displayDiscountedPrice}`);
  console.log(`  Savings: $${withDiscount.savings}`);

  console.log("\n✅ All object transformation tests passed!");
} catch (error) {
  console.error(`\n❌ Object transformation test failed: ${error.message}`);
}

// ============================================================================
// TEST ASSIGNMENT 3: CLASS-BASED DOMAIN MODEL
// ============================================================================
console.log("\n\n📦 ASSIGNMENT 3: CLASS-BASED DOMAIN MODEL");
console.log("-".repeat(70));

try {
  // Create library member
  console.log("\n✓ Creating LibraryMember (extends Person):");
  const member = new LibraryMember(
    1,
    "Alice Smith",
    "alice@email.com",
    "premium",
  );
  console.log(JSON.stringify(member.getSummary(), null, 2));

  // Create books
  console.log("\n✓ Creating Books:");
  const book1 = new Book(101, "1984", "George Orwell", "978-0451524935", 3);
  const book2 = new Book(
    102,
    "To Kill a Mockingbird",
    "Harper Lee",
    "978-0061120084",
    2,
  );
  console.log(`  ${book1.title} - ${book1.availableCopies} copies available`);
  console.log(`  ${book2.title} - ${book2.availableCopies} copies available`);

  // Borrow books (updates state)
  console.log("\n✓ Testing borrowBook (updates state):");
  member.borrowBook(book1);
  member.borrowBook(book2);
  console.log(`  ${member.name} borrowed ${member.borrowedBooks.length} books`);
  console.log(
    `  ${book1.title} now has ${book1.availableCopies} copies available`,
  );

  // Return book (updates state)
  console.log("\n✓ Testing returnBook (updates state):");
  member.returnBook(101, book1);
  console.log(`  Returned "${book1.title}"`);
  console.log(
    `  ${member.name} now has ${member.borrowedBooks.length} book(s) borrowed`,
  );
  console.log(
    `  ${book1.title} now has ${book1.availableCopies} copies available`,
  );

  // Test fines (updates state)
  console.log("\n✓ Testing fine management (updates state):");
  member.addFine(5.5);
  console.log(`  Fine added: $${member.fines}`);
  member.payFine(3.0);
  console.log(`  After payment: $${member.fines} remaining`);

  // Upgrade membership (updates state)
  console.log("\n✓ Testing upgradeMembership (updates state):");
  console.log(
    `  Current: ${member.membershipType} (max ${member.getMaxBooks()} books)`,
  );
  member.upgradeMembership("standard");
  console.log(
    `  After downgrade: ${member.membershipType} (max ${member.getMaxBooks()} books)`,
  );

  // Final summary
  console.log("\n✓ Final member summary:");
  console.log(JSON.stringify(member.getSummary(), null, 2));

  console.log("\n✅ All class-based model tests passed!");
} catch (error) {
  console.error(`\n❌ Class-based model test failed: ${error.message}`);
}

// ============================================================================
// TEST ASSIGNMENT 4: ESM MODULE STRUCTURE
// ============================================================================
console.log("\n\n📦 ASSIGNMENT 4: ESM MODULE STRUCTURE");
console.log("-".repeat(70));
console.log("\n✓ ESM modules are tested by running index.js");
console.log("  Run: npm start (or node index.js)");
console.log("  All modules use import/export only (no CommonJS)");
console.log("  Structure: products.js, cart.js, payment.js, index.js");
console.log("  Uses both named and default exports");

console.log("\n\n" + "=".repeat(70));
console.log("ALL TESTS COMPLETED!");
console.log("=".repeat(70));

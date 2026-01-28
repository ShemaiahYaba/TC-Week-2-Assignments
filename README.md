# JavaScript Assignments - Complete Solutions

This repository contains complete solutions for all four JavaScript assignments, demonstrating modern JavaScript practices, ES6+ features, and clean code principles.

## 📁 Project Structure

```markdown
├── assignment-1-object-transform.js # Object transformation module
├── assignment-2-function-utils.js # Function utilities module
├── assignment-3-class-model.js # Class-based domain model
├── ecommerce-app/ # ESM module structure
│ ├── package.json # Module configuration
│ ├── index.js # Entry point
│ ├── products.js # Products module
│ ├── cart.js # Cart module
│ ├── payment.js # Payment module
│ └── test.js # Comprehensive tests
└── README.md # This file
```

---

## 🎯 Assignment 1: Object Data Transformation

**File:** `assignment-1-object-transform.js`

### Features

- ✅ Accepts objects with nested properties
- ✅ Does NOT mutate original objects
- ✅ Adds computed properties (isAvailable, stockLevel, displayPrice, inventoryValue)
- ✅ Removes unnecessary properties (supplier, internalCode)
- ✅ Uses object destructuring
- ✅ Uses spread syntax
- ✅ NO loops (uses array methods like map, filter)

### Usage Example A1

```javascript
import { transformShopItem } from "./assignment-1-object-transform.js";

const item = {
  id: 1,
  name: "Laptop",
  price: 999.99,
  stock: 15,
  supplier: "TechCorp", // Will be removed
};

const transformed = transformShopItem(item);
// Result includes: isAvailable, stockLevel, displayPrice, inventoryValue
// Does NOT include: supplier
```

### Key Concepts Demonstrated A1

- Immutability through spread operator
- Object destructuring
- Computed properties
- Pure functions
- Array methods instead of loops

---

## 🎯 Assignment 2: Function Utilities Module

**File:** `assignment-2-function-utils.js`

### Features A2

- ✅ 5 reusable functions
- ✅ 2 higher-order functions
- ✅ 2 functions return other functions (closures)
- ✅ NO global variables
- ✅ All functions are pure
- ✅ Clear parameter validation

### Functions Included

1. **formatPrice(price, currency)** - Pure function for formatting prices
2. **createDiscountCalculator(discountPercent)** - Returns a discount function (closure)
3. **filterAndTransform(items, predicate, transform)** - Higher-order function
4. **calculateTax(amount, taxRate)** - Pure tax calculation
5. **createGreeter(greeting)** - Returns a greeting function (closure)

### Usage Example A2

```javascript
import {
  createDiscountCalculator,
  formatPrice,
} from "./assignment-2-function-utils.js";

// Create a specialized discount function
const apply20PercentOff = createDiscountCalculator(20);
console.log(apply20PercentOff(100)); // 80

// Use pure function
console.log(formatPrice(99.99)); // "$99.99"
```

### Key Concepts Demonstrated A2

- Higher-order functions
- Closures
- Pure functions
- Function composition
- Currying
- No side effects

---

## 🎯 Assignment 3: Class-Based Domain Model

**File:** `assignment-3-class-model.js`

### Features A3

- ✅ 2 classes (LibraryMember, Book)
- ✅ Uses inheritance (LibraryMember extends Person)
- ✅ Constructor and instance methods
- ✅ Multiple methods update internal state
- ✅ NO static methods
- ✅ In-memory storage only

### Classes

#### Person (Base Class)

- Properties: id, name, email, createdAt
- Methods: getInfo(), updateEmail()

#### LibraryMember (Extends Person)

- Additional properties: membershipType, borrowedBooks, fines
- Methods: borrowBook(), returnBook(), addFine(), payFine(), upgradeMembership()

#### Book

- Properties: id, title, author, isbn, stock
- Methods: isAvailable(), borrow(), returnBook(), addCopies()

### Usage Example

```javascript
import { LibraryMember, Book } from "./assignment-3-class-model.js";

const member = new LibraryMember(1, "Alice", "alice@email.com", "premium");
const book = new Book(101, "1984", "George Orwell", "978-0451524935", 3);

member.borrowBook(book); // Updates state
member.returnBook(101, book); // Updates state
```

### Key Concepts Demonstrated

- Class inheritance
- Constructor patterns
- State management
- Encapsulation
- Instance methods
- OOP principles

---

## 🎯 Assignment 4: ESM Module Structure

**Directory:** `ecommerce-app/`

### Features A4

- ✅ Uses import and export ONLY
- ✅ 3+ separate modules (products, cart, payment)
- ✅ Both named and default exports
- ✅ NO CommonJS (no require, module.exports)
- ✅ Entry file is index.js
- ✅ package.json with "type": "module"

### Modules

#### products.js

- Named exports: getAllProducts, getProductById, searchProducts, etc.
- Default export: Product catalog summary
- Manages product inventory

#### cart.js

- Named exports: addToCart, removeFromCart, getCartSummary, etc.
- Default export: Cart utilities object
- Manages shopping cart operations

#### payment.js

- Named exports: processPayment, calculateOrderTotal, getUserOrders, etc.
- Default export: Payment summary
- Handles payment processing and orders

#### index.js (Entry Point)

- Imports from all modules
- Demonstrates complete workflow
- Exports main API

### Usage

```bash
cd ecommerce-app
npm start  # Runs the demo
npm test   # Runs all tests
```

### Usage Example A4

```javascript
import { addToCart, processPayment } from "./ecommerce-app/index.js";

// Add items to cart
addToCart("user123", "p1", 2);

// Process payment
const result = processPayment("user123", paymentInfo, shippingAddress);
```

### Key Concepts Demonstrated A4

- ES Modules (ESM)
- Module boundaries
- Named vs default exports
- Import statements
- Module organization
- Dependency management

---

## 🚀 Running the Code

### Prerequisites

- Node.js 14+ (for ESM support)

### Run Individual Assignments

**Assignment 1:**

```javascript
import { transformShopItem } from "./assignment-1-object-transform.js";
// Use the functions
```

**Assignment 2:**

```javascript
import {
  formatPrice,
  createDiscountCalculator,
} from "./assignment-2-function-utils.js";
// Use the functions
```

**Assignment 3:**

```javascript
import { LibraryMember, Book } from "./assignment-3-class-model.js";
// Create instances and use methods
```

**Assignment 4:**

```bash
cd ecommerce-app
npm start
```

### Run All Tests

```bash
cd ecommerce-app
npm test
```

---

## 📚 Key Learning Outcomes

### Assignment 1 - Object Transformation

- Immutable data operations
- Object destructuring
- Spread syntax
- Avoiding loops with array methods

### Assignment 2 - Function Utilities

- Pure functions
- Higher-order functions
- Closures
- Function composition
- No side effects

### Assignment 3 - Classes

- OOP principles
- Inheritance
- State management
- Encapsulation
- Instance methods

### Assignment 4 - ESM Modules

- Modern JavaScript module system
- Import/export syntax
- Module organization
- Code separation
- Dependency management

---

/**
 * ASSIGNMENT 3: CLASS-BASED DOMAIN MODEL
 * Models a library system with books and members using OOP principles
 */

/**
 * Base class representing a Person
 */
class Person {
  constructor(id, name, email) {
    // Validate parameters
    if (!id || !name || !email) {
      throw new Error("ID, name, and email are required");
    }

    this.id = id;
    this.name = name;
    this.email = email;
    this.createdAt = new Date();
  }

  /**
   * Gets person's display information
   * @returns {string} Formatted person info
   */
  getInfo() {
    return `${this.name} (${this.email})`;
  }

  /**
   * Updates email address
   * @param {string} newEmail - New email address
   */
  updateEmail(newEmail) {
    if (!newEmail || typeof newEmail !== "string") {
      throw new Error("Valid email required");
    }
    this.email = newEmail;
  }
}

/**
 * LibraryMember class - extends Person
 * Represents a library member who can borrow books
 */
export class LibraryMember extends Person {
  constructor(id, name, email, membershipType = "standard") {
    super(id, name, email);

    this.membershipType = membershipType; // 'standard' or 'premium'
    this.borrowedBooks = [];
    this.borrowHistory = [];
    this.fines = 0;
  }

  /**
   * Gets the maximum number of books this member can borrow
   * @returns {number} Max books allowed
   */
  getMaxBooks() {
    return this.membershipType === "premium" ? 10 : 5;
  }

  /**
   * Borrows a book (updates internal state)
   * @param {Book} book - The book to borrow
   * @returns {boolean} Success status
   */
  borrowBook(book) {
    if (!book || !(book instanceof Book)) {
      throw new Error("Valid book required");
    }

    if (this.borrowedBooks.length >= this.getMaxBooks()) {
      throw new Error(`Cannot borrow more than ${this.getMaxBooks()} books`);
    }

    if (!book.isAvailable()) {
      throw new Error("Book is not available");
    }

    // Update state
    this.borrowedBooks.push({
      bookId: book.id,
      title: book.title,
      borrowedAt: new Date(),
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
    });

    book.borrow();

    return true;
  }

  /**
   * Returns a book (updates internal state)
   * @param {string} bookId - ID of the book to return
   * @param {Book} book - The book object
   */
  returnBook(bookId, book) {
    const borrowedIndex = this.borrowedBooks.findIndex(
      (b) => b.bookId === bookId,
    );

    if (borrowedIndex === -1) {
      throw new Error("Book not found in borrowed list");
    }

    const borrowedBook = this.borrowedBooks[borrowedIndex];

    // Check if overdue and add fine
    const now = new Date();
    if (now > borrowedBook.dueDate) {
      const daysOverdue = Math.ceil(
        (now - borrowedBook.dueDate) / (1000 * 60 * 60 * 24),
      );
      const fine = daysOverdue * 0.5; // $0.50 per day
      this.addFine(fine);
    }

    // Update state
    this.borrowHistory.push({
      ...borrowedBook,
      returnedAt: now,
    });

    this.borrowedBooks.splice(borrowedIndex, 1);
    book.returnBook();
  }

  /**
   * Adds a fine to the member's account (updates state)
   * @param {number} amount - Fine amount
   */
  addFine(amount) {
    if (typeof amount !== "number" || amount < 0) {
      throw new Error("Fine amount must be a positive number");
    }
    this.fines += amount;
  }

  /**
   * Pays fines (updates state)
   * @param {number} amount - Payment amount
   */
  payFine(amount) {
    if (typeof amount !== "number" || amount < 0) {
      throw new Error("Payment amount must be positive");
    }
    if (amount > this.fines) {
      throw new Error("Payment exceeds total fines");
    }
    this.fines -= amount;
  }

  /**
   * Upgrades membership type (updates state)
   * @param {string} newType - New membership type
   */
  upgradeMembership(newType) {
    if (newType !== "standard" && newType !== "premium") {
      throw new Error("Invalid membership type");
    }
    this.membershipType = newType;
  }

  /**
   * Gets member summary
   * @returns {object} Member information
   */
  getSummary() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      membershipType: this.membershipType,
      booksCurrentlyBorrowed: this.borrowedBooks.length,
      maxBooks: this.getMaxBooks(),
      totalBorrowHistory: this.borrowHistory.length,
      outstandingFines: this.fines,
    };
  }
}

/**
 * Book class - represents a library book
 */
export class Book {
  constructor(id, title, author, isbn, totalCopies = 1) {
    if (!id || !title || !author || !isbn) {
      throw new Error("ID, title, author, and ISBN are required");
    }

    this.id = id;
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.totalCopies = totalCopies;
    this.availableCopies = totalCopies;
    this.borrowCount = 0;
  }

  /**
   * Checks if book is available for borrowing
   * @returns {boolean} Availability status
   */
  isAvailable() {
    return this.availableCopies > 0;
  }

  /**
   * Borrows a copy of this book (updates state)
   */
  borrow() {
    if (this.availableCopies === 0) {
      throw new Error("No copies available");
    }
    this.availableCopies--;
    this.borrowCount++;
  }

  /**
   * Returns a copy of this book (updates state)
   */
  returnBook() {
    if (this.availableCopies >= this.totalCopies) {
      throw new Error("All copies already returned");
    }
    this.availableCopies++;
  }

  /**
   * Adds more copies (updates state)
   * @param {number} copies - Number of copies to add
   */
  addCopies(copies) {
    if (typeof copies !== "number" || copies < 1) {
      throw new Error("Must add at least 1 copy");
    }
    this.totalCopies += copies;
    this.availableCopies += copies;
  }

  /**
   * Gets book information
   * @returns {object} Book details
   */
  getInfo() {
    return {
      id: this.id,
      title: this.title,
      author: this.author,
      isbn: this.isbn,
      totalCopies: this.totalCopies,
      availableCopies: this.availableCopies,
      isAvailable: this.isAvailable(),
      totalBorrows: this.borrowCount,
    };
  }
}

// Example usage:
/*
const member = new LibraryMember(1, 'Alice Smith', 'alice@email.com', 'premium');
const book = new Book(101, '1984', 'George Orwell', '978-0451524935', 3);

member.borrowBook(book);
console.log(member.getSummary());
console.log(book.getInfo());
*/

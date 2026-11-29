// ===== BookNest - Version 2 - script.js =====

// --- Variables ---
let readingListCount = 0;       // number, starts at 0
let readingListTitles = "";     // string, titles of added books
const featuredBookTitle = "The Alchemist"; // string
const featuredBookInStock = true;          // Boolean (change to false to test)

// --- Select elements ---
const countEl = document.getElementById("reading-list-count");
const messageEl = document.getElementById("reading-list-message");
const booksEl = document.getElementById("reading-list-books");
const welcomeEl = document.getElementById("welcome-message");
const availabilityEl = document.getElementById("availability-message");
const searchInput = document.getElementById("search-input");
const searchMessage = document.getElementById("search-message");

// --- Welcome and availability messages ---
function showWelcomeMessage() {
  welcomeEl.textContent = "Welcome to BookNest!";

  if (featuredBookInStock) {
    availabilityEl.textContent = "Featured book: " + featuredBookTitle + " is in stock and ready to read!";
  } else {
    availabilityEl.textContent = "Featured book: " + featuredBookTitle + " is currently out of stock.";
  }
}

// --- Add a book to the reading list ---
function addToReadingList(button) {
  const card = button.parentElement;                    // the book card
  const bookTitle = card.querySelector("h3").textContent; // string

  readingListCount = readingListCount + 1;

  // Build the list of titles
  if (readingListTitles === "") {
    readingListTitles = bookTitle;
  } else {
    readingListTitles = readingListTitles + ", " + bookTitle;
  }

  countEl.textContent = "Books added: " + readingListCount;
  messageEl.textContent = '"' + bookTitle + '" has been added to your reading list!';
  booksEl.textContent = "Your books: " + readingListTitles;

  // Stop the same book being added twice
  button.textContent = "Added ✓";
  button.disabled = true;
}

// --- Search for a book title ---
function searchBook() {
  const searchValue = searchInput.value.trim(); // string

  if (searchValue === "") {
    searchMessage.textContent = "Please type a book title to search.";
  } else {
    searchMessage.textContent = 'You searched for: "' + searchValue + '"';
  }
}

// Show the welcome message when the page loads
showWelcomeMessage();
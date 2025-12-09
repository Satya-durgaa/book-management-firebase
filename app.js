// app.js
// IMPORTANT:
// 1. Replace the firebaseConfig object with your own config from Firebase console.
// 2. Make sure Firestore is enabled in your project.

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc,
} from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

// TODO: Paste your own config here
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// DOM elements
const addBookForm = document.getElementById("addBookForm");
const booksContainer = document.getElementById("booksContainer");
const statusText = document.getElementById("statusText");

// Modal elements
const detailsModal = document.getElementById("detailsModal");
const closeModalBtn = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalAuthor = document.getElementById("modalAuthor");
const modalPrice = document.getElementById("modalPrice");

// Reference to "books" collection
const booksColRef = collection(db, "books");

// Listen for realtime updates
onSnapshot(
  booksColRef,
  (snapshot) => {
    const books = [];
    snapshot.forEach((docSnap) => {
      books.push({ id: docSnap.id, ...docSnap.data() });
    });
    renderBooks(books);
    statusText.textContent = `Loaded ${books.length} book(s) from Firestore (realtime).`;
  },
  (error) => {
    console.error("Error listening to Firestore:", error);
    statusText.textContent = "Error connecting to Firestore. Check console.";
  }
);

// Handle add book form submit
addBookForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const price = parseFloat(document.getElementById("price").value);
  const imageUrl = document.getElementById("imageUrl").value.trim();

  if (!title || !author || isNaN(price) || !imageUrl) {
    alert("Please fill all the fields correctly.");
    return;
  }

  try {
    await addDoc(booksColRef, {
      title,
      author,
      price,
      coverImageURL: imageUrl,
    });

    // Clear the form
    addBookForm.reset();
  } catch (err) {
    console.error("Error adding book:", err);
    alert("Error adding book. Check console for details.");
  }
});

// Render books in UI
function renderBooks(books) {
  booksContainer.innerHTML = "";

  if (books.length === 0) {
    booksContainer.innerHTML = "<p>No books found. Add some!</p>";
    return;
  }

  books.forEach((book) => {
    const card = document.createElement("article");
    card.className = "book-card";

    const img = document.createElement("img");
    img.src = book.coverImageURL || "https://via.placeholder.com/300x200?text=No+Image";
    img.alt = book.title;

    const titleEl = document.createElement("h3");
    titleEl.className = "book-title";
    titleEl.textContent = book.title;

    const authorEl = document.createElement("p");
    authorEl.className = "book-author";
    authorEl.textContent = `Author: ${book.author}`;

    const priceEl = document.createElement("p");
    priceEl.className = "book-price";
    priceEl.textContent = `₹${book.price}`;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    // Update Author Button
    const updateBtn = document.createElement("button");
    updateBtn.className = "btn secondary";
    updateBtn.textContent = "Update Author";
    updateBtn.addEventListener("click", () => handleUpdateAuthor(book));

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn danger";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => handleDeleteBook(book));

    // View Details Button
    const viewBtn = document.createElement("button");
    viewBtn.className = "btn secondary";
    viewBtn.textContent = "View Details";
    viewBtn.addEventListener("click", () => openModal(book));

    actions.appendChild(updateBtn);
    actions.appendChild(deleteBtn);
    actions.appendChild(viewBtn);

    card.appendChild(img);
    card.appendChild(titleEl);
    card.appendChild(authorEl);
    card.appendChild(priceEl);
    card.appendChild(actions);

    booksContainer.appendChild(card);
  });
}

// Update author
async function handleUpdateAuthor(book) {
  const newAuthor = prompt("Enter new author name:", book.author);
  if (newAuthor === null) return; // cancelled
  const trimmed = newAuthor.trim();
  if (!trimmed) {
    alert("Author name cannot be empty.");
    return;
  }

  const bookDocRef = doc(db, "books", book.id);
  try {
    await updateDoc(bookDocRef, { author: trimmed });
  } catch (err) {
    console.error("Error updating author:", err);
    alert("Error updating author. Check console.");
  }
}

// Delete book
async function handleDeleteBook(book) {
  const confirmDelete = confirm(`Are you sure you want to delete "${book.title}"?`);
  if (!confirmDelete) return;

  const bookDocRef = doc(db, "books", book.id);
  try {
    await deleteDoc(bookDocRef);
  } catch (err) {
    console.error("Error deleting book:", err);
    alert("Error deleting book. Check console.");
  }
}

// Modal functions
function openModal(book) {
  modalImage.src = book.coverImageURL || "https://via.placeholder.com/300x200?text=No+Image";
  modalTitle.textContent = book.title;
  modalAuthor.textContent = book.author;
  modalPrice.textContent = book.price;
  detailsModal.classList.remove("hidden");
}

closeModalBtn.addEventListener("click", () => {
  detailsModal.classList.add("hidden");
});

detailsModal.addEventListener("click", (e) => {
  if (e.target === detailsModal) {
    detailsModal.classList.add("hidden");
  }
});

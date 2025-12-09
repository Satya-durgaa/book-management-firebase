# Book Management Web App (Firebase + Firestore)

This is a simple **Book Management Web Application** built using **HTML, CSS, JavaScript, and Firebase Firestore**.

## Features

- Firebase Firestore as backend
- Add dummy books
- Fetch & display books as cards (3 per row on desktop)
- Sidebar with Add Book form (Title, Author, Price, Image URL)
- Realtime sync using `onSnapshot`:
  - Add book
  - Update author
  - Delete book
- View Details modal for each book

## Firebase Setup

1. Go to Firebase Console and create a new project.
2. Enable **Firestore Database**.
3. Go to **Project Settings → Your apps → Web app**.
4. Copy the Firebase config and paste into `app.js`:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

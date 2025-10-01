import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBxXg66nBSLQRNkTvLoLd6EReVMi7cGM-Q",
  authDomain: "trabalhoteste-8d696.firebaseapp.com",
  databaseURL: "https://trabalhoteste-8d696-default-rtdb.firebaseio.com",
  projectId: "trabalhoteste-8d696",
  storageBucket: "trabalhoteste-8d696.firebasestorage.app",
  messagingSenderId: "123346778647",
  appId: "1:123346778647:web:bae2f0889feee5d5a73a52",
  measurementId: "G-4SXJ637CHM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db, app };
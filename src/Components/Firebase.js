// src/Components/Firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
   apiKey: "AIzaSyCavw-aFOWFS7uyItwyEsmaqKhHSQO7_oY",
   authDomain: "chatapp2-e799c.firebaseapp.com",
   databaseURL:
      "https://chatapp2-e799c-default-rtdb.asia-southeast1.firebasedatabase.app",
   projectId: "chatapp2-e799c",
   storageBucket: "chatapp2-e799c.firebasestorage.app",
   messagingSenderId: "201109282401",
   appId: "1:201109282401:web:178f00e4bd95bed797d420",
   measurementId: "G-D1Y7TC6RR0",
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export default app;

/*
   // Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBdrhJg9_MFv64al2NU-iyemeQKJqwvW3s",
  authDomain: "chatapp-6e723.firebaseapp.com",
  projectId: "chatapp-6e723",
  storageBucket: "chatapp-6e723.firebasestorage.app",
  messagingSenderId: "177422738072",
  appId: "1:177422738072:web:461ad77131a297dfc026ed",
  measurementId: "G-VYEE8LW49B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
*/

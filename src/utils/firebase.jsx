// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAuIEWW3BZ_gMTgKRItirrD8NRCgrH2KMo",
  authDomain: "netflix-gpt-47881.firebaseapp.com",
  projectId: "netflix-gpt-47881",
  storageBucket: "netflix-gpt-47881.firebasestorage.app",
  messagingSenderId: "768057635816",
  appId: "1:768057635816:web:5d3e6000f484b653caea5d",
  measurementId: "G-5V5DM9NHXY",
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);

export { app, analytics };

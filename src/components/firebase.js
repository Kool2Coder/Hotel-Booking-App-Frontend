// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDcuyjA89toFetCGgucMM0DV9HEZ6HTSk0",
  authDomain: "hotel-booking-system-login.firebaseapp.com",
  projectId: "hotel-booking-system-login",
  storageBucket: "hotel-booking-system-login.firebasestorage.app",
  messagingSenderId: "172786295510",
  appId: "1:172786295510:web:1f17af16e97947e6a51f77",
  measurementId: "G-YGHPKBGQGW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const analytics = getAnalytics(app);
export { auth, googleProvider };
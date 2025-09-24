
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAFVd8ON1HsGvi5kJ2EoWgEhMpqHiQxsbg",
  authDomain: "ai-career-booster-fe63e.firebaseapp.com",
  projectId: "ai-career-booster-fe63e",
  storageBucket: "ai-career-booster-fe63e.firebasestorage.app",
  messagingSenderId: "264006117130",
  appId: "1:264006117130:web:f7c436abb1ee0ab6737cf3",
  measurementId: "G-RM1Q3GNN8J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and export it for use in other components
export const auth = getAuth(app);
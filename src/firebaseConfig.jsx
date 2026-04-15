// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCWK5k9W2yuPG2vB2hmwBSxUlKbc5pdqMs",
  authDomain: "sanjar-c4340.firebaseapp.com",
  projectId: "sanjar-c4340",
  storageBucket: "sanjar-c4340.firebasestorage.app",
  messagingSenderId: "360390238814",
  appId: "1:360390238814:web:e6369a50ca609bf001cacf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);

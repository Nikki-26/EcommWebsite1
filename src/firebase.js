// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAxk9MiAwjat9iOeKkS_VUBziC7zQROIZ0",
  authDomain: "ecomm-nikita.firebaseapp.com",
  projectId: "ecomm-nikita",
  storageBucket: "ecomm-nikita.firebasestorage.app",
  messagingSenderId: "629855532572",
  appId: "1:629855532572:web:ccd12bb18a84ab0402d1d9",
  measurementId: "G-RH7R79MW65",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);
export { db };

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCUFtIjjhZ596LQX5q8SzBLYeoZQrf4p0U",
    authDomain: "bill-buddy-3ccbe.firebaseapp.com",
    projectId: "bill-buddy-3ccbe",
    storageBucket: "bill-buddy-3ccbe.firebasestorage.app",
    messagingSenderId: "941028010337",
    appId: "1:941028010337:web:d64f485451b47719873d20",
    measurementId: "G-05YM71NVCY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;
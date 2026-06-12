// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider} from "firebase/auth";
import { exp } from "firebase/firestore/pipelines";
const firebaseConfig = {
  apiKey: "AIzaSyBuWW974D-4FaBgOZKSo2eAkwlmfes87mE",
  authDomain: "resume-analsyer.firebaseapp.com",
  projectId: "resume-analsyer",
  storageBucket: "resume-analsyer.firebasestorage.app",
  messagingSenderId: "394361015394",
  appId: "1:394361015394:web:b9de03b37b132dcc23153b",
  measurementId: "G-MJG6P1KWG2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const provider=new GoogleAuthProvider();
export {auth,provider};
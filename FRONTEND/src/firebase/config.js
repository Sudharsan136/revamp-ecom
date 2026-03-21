import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBX3jwbpr8oPFpY3FVMMc2qWJ1dNeQpX_o",
  authDomain: "revampecom-7a87c.firebaseapp.com",
  projectId: "revampecom-7a87c",
  storageBucket: "revampecom-7a87c.firebasestorage.app",
  messagingSenderId: "363634654774",
  appId: "1:363634654774:web:ae69c0f7fb2a45d1dde297",
  measurementId: "G-RN6ESVXFZZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

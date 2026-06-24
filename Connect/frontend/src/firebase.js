 
import { initializeApp } from "firebase/app";
import { getAuth ,GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCNNQ6jKu5APE_R3oQh0WlPmQhXjttqSdg",
  authDomain: "connect-2124.firebaseapp.com",
  projectId: "connect-2124",
  storageBucket: "connect-2124.firebasestorage.app",
  messagingSenderId: "677167727403",
  appId: "1:677167727403:web:8d75c4f8114b997be33b6e",
  measurementId: "G-LEVL569KJP"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

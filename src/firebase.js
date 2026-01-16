import {getAuth} from "firebase/auth";
import {initializeApp} from "firebase/app";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC1jHwqzK80XbAvQ5fu_rs5CQ3E_DLh7m4",
  authDomain: "register-login-test-2818e.firebaseapp.com",
  projectId: "register-login-test-2818e",
  storageBucket: "register-login-test-2818e.firebasestorage.app",
  messagingSenderId: "1029678496108",
  appId: "1:1029678496108:web:a2a01f19c3fba99b6d1b49"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);



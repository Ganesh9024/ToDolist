import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "TEMP_KEY",
  authDomain: "TEMP_DOMAIN",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

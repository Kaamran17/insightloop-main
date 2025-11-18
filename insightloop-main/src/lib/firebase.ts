import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCApVV8vgHs_oL4Z1ZBTEgpxlcYQwNPRYs",
  authDomain: "studio-3066740524-80413.firebaseapp.com",
  databaseURL: "https://studio-3066740524-80413-default-rtdb.firebaseio.com",
  projectId: "studio-3066740524-80413",
  storageBucket: "studio-3066740524-80413.appspot.com",
  messagingSenderId: "1044840376483",
  appId: "1:1044840376483:web:a15ce5d5ecfbfd66243716"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

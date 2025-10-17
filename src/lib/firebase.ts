import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { getFirestore, Firestore } from "firebase/firestore";

const firebaseConfig = {
  "projectId": "studio-9111926019-d35bb",
  "appId": "1:701177191941:web:f1fdd67ab7c131c88a066c",
  "apiKey": "AIzaSyD1m1EP0CcB3BeK7vgPmRn-L1FVlNLfgcM",
  "authDomain": "studio-9111926019-d35bb.firebaseapp.com",
  "storageBucket": "studio-9111926019-d35bb.appspot.com",
  "messagingSenderId": "701177191941",
};

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const db: Firestore = getFirestore(app);

export { app, db };

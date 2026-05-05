import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCoY64Q4puZjJAK4WRE19DOhSi2kyQPBcc",
  authDomain: "tedarik-zinciri-cddbe.firebaseapp.com",
  projectId: "tedarik-zinciri-cddbe",
  storageBucket: "tedarik-zinciri-cddbe.firebasestorage.app",
  messagingSenderId: "226671129425",
  appId: "1:226671129425:web:6cdb2ccddc302e6f94d970",
  measurementId: "G-XLC80L5LV4"
};

// Uygulama daha önce başlatılmışsa onu kullan, yoksa yenisini başlat
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Firestore (Veritabanı) ve Storage referansları
export const db = getFirestore(app);
export const storage = getStorage(app);

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // setPersistence'i kaldırmıyoruz ama web'de otomatik LOCAL olur
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAda2d_dvWcM2DZshoG4ner2UbJcbLslHo",
  authDomain: "lanchat5.firebaseapp.com",
  projectId: "lanchat5",
  storageBucket: "lanchat5.firebasestorage.app",
  messagingSenderId: "631860647802",
  appId: "1:631860647802:web:04ea48b7a0b918ce7128c3",
  measurementId: "G-X4K39ZS1Q8"
};

const app = initializeApp(firebaseConfig);

// Analytics sadece web'de
let analytics = null;
if (typeof window !== 'undefined') {
  try {
    analytics = getAnalytics(app);
  } catch (error) {
    console.warn("Analytics not available:", error);
  }
}

// Auth ve DB export
export const auth = getAuth(app);
export const db = getFirestore(app);
export { analytics };

// Web'de persistence otomatik LOCAL olur, ekstra setPersistence yapma (Expo web'de bazen çakışıyor)
console.log("Firebase initialized for web");

export default app;

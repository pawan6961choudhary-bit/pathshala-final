import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBfDK1gfW8i3_YvyGqF16OIXuyU6r885YU",
  authDomain: "pathshalax-81736.firebaseapp.com",
  projectId: "pathshalax-81736",
  storageBucket: "pathshalax-81736.firebasestorage.app",
  messagingSenderId: "1014059093090",
  appId: "1:1014059093090:web:2166485a361ce409bfd53b",
  measurementId: "G-GT5JF7SY11"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

// Analytics can fail in some environments (like restricted iframes), so we initialize it conditionally
let analytics = null;
isSupported().then(yes => {
  if (yes) {
    analytics = getAnalytics(app);
  }
}).catch(err => {
  console.warn("Firebase Analytics not supported in this environment", err);
});

export { analytics };
import { initializeApp } from "firebase/app";
import {
  getAuth,
  connectAuthEmulator,
  GoogleAuthProvider,
} from "firebase/auth";
import {
  getFirestore,
  connectFirestoreEmulator,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
} from "firebase/firestore";
import { getStorage, connectStorageEmulator } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDR9dJvAGpH9QGd5ui0JxyENtgl1fBmetA",
  authDomain: "xifau-9cd7a.firebaseapp.com",
  projectId: "xifau-9cd7a",
  storageBucket: "xifau-9cd7a.firebasestorage.app",
  messagingSenderId: "284069783706",
  appId: "1:284069783706:web:8d47f6a5ff12ae99f05723",
  measurementId: "G-H5TZJLMYZP",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
// const db = getFirestore(app);
const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager(),
  }),
});
const storage = getStorage(app);

// Use a consistent flag to connect to the emulator
// const USE_EMULATOR = process.env.NODE_ENV === "development";

// if (USE_EMULATOR) {
//   // const ipAddress = "192.168.227.52";
//   const ipAddress = "localhost";
//   // Use a try/catch block to prevent errors if the emulator is not running
//   try {
//     connectAuthEmulator(auth, `http://${ipAddress}:9099`, {
//       disableWarnings: true,
//     });
//     connectFirestoreEmulator(db, ipAddress, 8080);
//     connectStorageEmulator(storage, ipAddress, 9199);
//   } catch (error) {
//     console.error("Failed to connect to Firebase emulators:", error);
//   }
// }

// Initialize Authentication providers
const googleProvider = new GoogleAuthProvider();

export { auth, db, storage, googleProvider };

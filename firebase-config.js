import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyDm9z95VmhsWIPALrZMj6VsbeoLGJwIEiU",
  authDomain: "brakeworkshop-58ed5.firebaseapp.com",
  projectId: "brakeworkshop-58ed5",
  storageBucket: "brakeworkshop-58ed5.firebasestorage.app",
  messagingSenderId: "1072225551168",
  appId: "1:1072225551168:web:40d4567c3a588e6894f0a5"
};
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);  // ✅ أضفنا هذا!

export default app;
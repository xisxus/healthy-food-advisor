import { initializeApp }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getDatabase,
ref,
push,
set,
onValue
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAXHnhjWHpAI9XuiArEei_2HH7zySI8fOQ",
  authDomain: "healthy-food-advisor-52332.firebaseapp.com",
  databaseURL: "https://healthy-food-advisor-52332-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "healthy-food-advisor-52332",
  storageBucket: "healthy-food-advisor-52332.firebasestorage.app",
  messagingSenderId: "785888417571",
  appId: "1:785888417571:web:9327f2558b4c6bef821e96",
  measurementId: "G-MPLDQE9DLJ"
};
const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);

export {
ref,
push,
set,
onValue
};
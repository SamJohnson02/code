// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase, ref, set } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDHOkYt47V38jWiqYXPR2aNjRjYFWFDO2k",
  authDomain: "netflixcomms200.firebaseapp.com",
  databaseURL: "https://netflixcomms200-default-rtdb.firebaseio.com",
  projectId: "netflixcomms200",
  storageBucket: "netflixcomms200.appspot.com",
  messagingSenderId: "650073193906",
  appId: "1:650073193906:web:9c87d7a5c6bfa57ca978ab",
  measurementId: "G-C64WZ0HL54"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const db = getDatabase();

const dataRef = ref(db, 'https://netflixcomms200-default-rtdb.firebaseio.com');

// Set the data
const newData = {
  key1: 'value1',
  key2: 'value2'
};

set(dataRef, newData)
  .then(() => {
    console.log('Data added successfully!');
  })
  .catch((error) => {
    console.error('Error adding data: ', error);
  });
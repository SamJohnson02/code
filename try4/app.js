// Import the functions you need from the SDKs you need
//import firebase from "@firebase/app-compat";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-app.js";
import { getDatabase, set, ref, onValue } from "https://www.gstatic.com/firebasejs/10.11.0/firebase-database.js";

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

const db = getDatabase();


// Writing to the databse --------------------------------------------------------
function writeUserData(userID, username, email, password) {
  set(ref(db, 'userID/' + userID), {
    username: username,
    email: email,
    password: password,
  });
}

function writeCommentData(commentID, videoID, userID, comment) {
  set(ref(db, 'commentID/' + commentID), {
    videoID: videoID,
    userID: userID,
    comment: comment
  });
}

function writeVideoData(videoID, type, title) {
  set(ref(db, 'videoID/' + videoID), {
    type: type,
    title: title,
  });
}
// writing to the database -----------------------------------------------------------------
//
// reading from the databse --------------------------------------------------------------------
function getCommentData(commentID) {
  const commentRef = ref(db, 'commentID/' + commentID);
  onValue(commentRef, (snapshot) => {
    const data = snapshot.val();
    console.log(data);
  });
}

function getUserData(userID) {
  const userRef = ref(db, 'userID/' + userID);
  onValue(userRef, (snapshot) => {
    const data = snapshot.val();
    console.log(data);
  });
}

function getVideoData(videoID) {
  const videoRef = ref(db, 'videoID/' + videoID);
  onValue(videoRef, (snapshot) => {
    const data = snapshot.val();
    console.log(data);
  });
}
// reading from database --------------------------------------------------------------------------
//
// idk



function addComment() {
  // Find the associated textarea element
  var commentText = document.getElementById('commentInput').value;
  var id = "cID" + Math.random().toString(16).slice(2);

  console.log('run good');
  console.log(id);
  writeCommentData(id, 'v0001', 'u0001', commentText);

  // Clear the textarea after processing
  commentInput.value = '';
}

document.getElementById("addCommentButton").addEventListener("click", addComment);


//function to get netflix id
function showSectionBasedOnUrl() {
  // Get the current URL of the webpage
  // const url = window.location.href;

  chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
    var currentTab = tabs[0];
    var currentUrl = currentTab.url;
    //console.log("Current URL: " + currentUrl);
  
    // Check if the URL contains the necessary patterns
    if (currentUrl.includes("https://www.netflix.com/watch")) {
      //blah
    } else {
        document.getElementById("commentSection").style.display = "none";
        document.getElementById("netflixSection").style.display = "none";
        document.getElementById("promptMessage").style.display = "block";
    }
  });
}

/*
writeUserData('u0001', 'samjj02', 'samjj02@gmail.com', 'password');
writeUserData('u0002', 'bobgg99', 'bobgg99@gmail.com', 'password');

writeCommentData('c00001', 'v001', 'u0001', 'nice video');
writeCommentData('c00002', 'v001', 'u0002', 'great video');

writeVideoData('v001', 'movie', 'Spider-Man');
writeVideoData('v002', 'movie', 'Spider-Man 2');

*/

getCommentData('c00001');
getUserData('u0001');
getVideoData('v001');



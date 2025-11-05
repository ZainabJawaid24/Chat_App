import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import {getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup, signOut, GoogleAuthProvider, onAuthStateChanged} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getDatabase, ref, push, onChildAdded } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
 

  const firebaseConfig = {
    apiKey: "AIzaSyB04E1MHO04VZCmXi02mfmPJFg1U3KDt5Y",
    authDomain: "authentication-app-25e0c.firebaseapp.com",
    databaseURL: "https://authentication-app-25e0c-default-rtdb.firebaseio.com",
    projectId: "authentication-app-25e0c",
    storageBucket: "authentication-app-25e0c.firebasestorage.app",
    messagingSenderId: "8677528951",
    appId: "1:8677528951:web:c9a4df6d1bab4da2dfbd72",
    measurementId: "G-5GCYL1FVMT"
  };


  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const db = getDatabase(app);

// Sign Up with Email/Password 
document.getElementById("signup-btn")?.addEventListener("click", () => {
  const email = document.getElementById("signup-email").value;
  const password = document.getElementById("signup-password").value;

  createUserWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Sign Up Successful!");
      window.location.href = "chat.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

// Login with Email/Password 
document.getElementById("login-btn")?.addEventListener("click", () => {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  signInWithEmailAndPassword(auth, email, password)
    .then(() => {
      alert("Login Successful!");
      window.location.href = "chat.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

// Continue with Google 
document.getElementById("google-btn")?.addEventListener("click", () => {
  signInWithPopup(auth, provider)
    .then(() => {
      alert("Login Successful!");
      window.location.href = "chat.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

// Logout 
document.getElementById("logout-btn")?.addEventListener("click", () => {
  signOut(auth)
    .then(() => {
      alert("Logged Out Successfully!");
      window.location.href = "index.html";
    })
    .catch((error) => {
      alert(error.message);
    });
});

// Show User Email on Welcome Page 
onAuthStateChanged(auth, (user) => {
  if (user && window.location.pathname.includes("welcome.html")) {
    document.getElementById("user-email").textContent = user.email;
  } else if (!user && window.location.pathname.includes("welcome.html")) {
    window.location.href = "index.html";
  }
});


// real time chat box open
window.sendMessage = function () { 
    let username = document.getElementById("username").value; 
    let message = document.getElementById("message").value; 
 
    if (username === "" || message === "") return; 
 
    // Push message to Firebase 
    push(ref(db, "messages"), { 
        name: username, 
        text: message 
    }); 
 
    document.getElementById("message").value = ""; // Clear input 
}; 
 
// Function to listen for new messages 
onChildAdded(ref(db, "messages"), function(snapshot) { 
    let data = snapshot.val(); 
    let messageBox = document.getElementById("messages"); 
    let msgElement = document.createElement("p"); 
    msgElement.textContent = data.name + ": " + data.text; 
    messageBox.appendChild(msgElement); 
    messageBox.scrollTop = messageBox.scrollHeight;   
 
 });
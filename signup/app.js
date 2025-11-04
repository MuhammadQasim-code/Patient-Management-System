// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBshR5_1KzosHz1RWTI9rb7pPZRhekcOiM",
  authDomain: "patient-management-syste-80c73.firebaseapp.com",
  projectId: "patient-management-syste-80c73",
  storageBucket: "patient-management-syste-80c73.firebasestorage.app",
  messagingSenderId: "722164717839",
  appId: "1:722164717839:web:f5614aa36f91f68067c67a",
  measurementId: "G-NMZQ3P9PWH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth();
const db = getDatabase();

let username = document.getElementById("username")
let email = document.getElementById("email")
let password = document.getElementById("password")
let userType = document.getElementById("userType")


window.signUp = () => {
  let obj =
  {
    userName: username.value,
    email: email.value,
    password: password.value,
    userType: userType.value
  }
  console.log(obj)

  createUserWithEmailAndPassword(auth, obj.email, obj.password)
    .then(res => {
      const uid = res.user.uid;
      obj.uid = uid


      if (obj.userType === "patient") {
        const path = ref(db, `users/patients/${uid}`)
        set(path, obj).then(() => {

          window.location.href = ("../index.html")
        })
      } else {
        const path = ref(db, `users/doctors/${uid}`)
        set(path, obj).then(() => {

          window.location.href = ("../Doctor/index.html")
        })

      }

    })
}




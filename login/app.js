  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
  import { getAuth,signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
  import { getDatabase, ref, get } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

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
  const db = getDatabase()

  let email = document.getElementById("email")
  let password = document.getElementById("password")
  let userType = document.getElementById("userType")

  window.login = ()=>{
    let obj = {
        email:email.value,
        password:password.value,
        userType:userType.value
    }
    console.log(obj)

    
      signInWithEmailAndPassword(auth, obj.email, obj.password)
    .then((userCredential) => {
      const uid = userCredential.user.uid;
      let path;

      if (obj.userType === "patient") {
        path = ref(db, `users/patients/${uid}`);
      } else {
        path = ref(db, `users/doctors/${uid}`);
      }

      get(path).then((data) => {
        let userData = data.val();

        if (userData && userData.email === obj.email) {
          if (obj.userType === "patient") {
            window.location.href = "../index.html";
          } else {
            window.location.href = "../Doctor/index.html";
          }
        } 
      });
    })
    .catch((err) => {
      console.log(err);
      
    });
};

  



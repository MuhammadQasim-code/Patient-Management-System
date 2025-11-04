  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
  import { getAuth,onAuthStateChanged,signOut } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
  import { getDatabase ,ref , get ,onValue } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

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
  const AppointmentInfo = document.getElementById("AppointmentInfo")

  let init = () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        console.log(user)
        getAppointments(user.uid)
       
      }else {
  
        console.log("User is signed out")
  
        // ...
      }
    });
  
  }

  let getAppointments = (uid)=>{
    const path = ref(db , `Appointment/${uid}`)
    onValue(path ,(data) => {
      if(data.exists()){
        const appointments = Object.values(data.val())
        console.log(appointments)
        renderAppointments(appointments)
      }
    })
  }

  let renderAppointments = (appointments)=>{
    AppointmentInfo.innerHTML=""

    appointments.forEach((a)=>{
      AppointmentInfo.innerHTML += `<div class="text-medium font-mono font-bold p-2 ">
      
      <h3 class>Patient Name :: ${a.name}</h3>
      <p>Doctor: ${a.doctor}</p>
      <p>Date & Time: ${a.datetime}</p>
      <p>Reason: ${a.reason}</p>
      <hr>
      </div>
      `
    })
  }

init()



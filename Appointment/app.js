// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-analytics.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-auth.js";
import { getDatabase,ref,set ,get,push,onValue} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-database.js";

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

const name = document.getElementById("name")
const doctor = document.getElementById("doctor")
const datetime = document.getElementById("datetime")
const reason = document.getElementById("reason")
let uid;



let init = () => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      // User is signed in, see docs for a list of available properties
      // https://firebase.google.com/docs/reference/js/auth.user
      console.log(user)

      const path = ref(db,`users/doctors`)
      onValue(path,((data)=>{
          if(data.exists()){
        const doctors = Object.values(data.val())
            doctor.innerHTML = `<option value="">Select</option>`;
          doctors.forEach((d) => {
            doctor.innerHTML += `<option value="${d.userName}">${d.userName}</option>`;
        
          
      })}
      }))
    

   

      window.submitNow = () => {
      
      let obj = {
        name:name.value,
        doctor:doctor.value,
        datetime:datetime.value,
        reason:reason.value,
        uid:user.uid
      }  

      const path = ref(db , `Appointment/${user.uid}`)
      push(path,obj).then(()=>{

        window.location.replace("../MyAppointment/index.html")
        
      })
      }



      // ...
    } else {

      console.log("User is signed out")

      // ...
    }
  });

}
init()



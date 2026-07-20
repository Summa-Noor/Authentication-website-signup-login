  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-analytics.js";
  import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDExiovI0dCc8yfkDKHKm4aq1856K2OcIE",
    authDomain: "authentication-project-3d16a.firebaseapp.com",
    projectId: "authentication-project-3d16a",
    storageBucket: "authentication-project-3d16a.firebasestorage.app",
    messagingSenderId: "169895620974",
    appId: "1:169895620974:web:5becab2483b8048601117f",
    measurementId: "G-SPYQ86K7G5"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
  const auth = getAuth();

  let email = document.querySelector('#email').value;
    let password = document.querySelector('#password').value;
      let submit = document.querySelector('.submitbtn');

      //addinmg event listner

      submit.addEventListener('click' ,(e)=>{
        e.preventDefault()

         let email = document.querySelector('#email').value;
         let password = document.querySelector('#password').value;

         signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    alert("login successfully");
    window.location.href ='home.html';
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    alert(errorMessage);
    // ..
  });

      });
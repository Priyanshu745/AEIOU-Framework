// firebase.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const firebaseConfig = {

    apiKey: "AIzaSyCLC7HUXg0d7of9yI1N-5NieLVpob3iv_Q",

    authDomain: "submissions-35d33.firebaseapp.com",

    projectId: "submissions-35d33",

    storageBucket: "submissions-35d33.firebasestorage.app",

    messagingSenderId: "477391208661",

    appId: "1:477391208661:web:1d0386c3a2ef04c147a25c"

};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

export { db };
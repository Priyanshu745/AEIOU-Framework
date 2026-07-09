import { db } from "./firebase.js";

import {

    collection,

    addDoc,

    serverTimestamp

} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const form = document.getElementById("aeiouForm");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const accessCode = sessionStorage.getItem("accessCode");

    const submission = {

        accessCode: accessCode,

        name: document.getElementById("name").value,

        regNo: document.getElementById("regNo").value,

        activities: document.getElementById("activities").value,

        environment: document.getElementById("environment").value,

        interaction: document.getElementById("interaction").value,

        objects: document.getElementById("objects").value,

        users: document.getElementById("users").value,

        createdAt: serverTimestamp()

    };

    try{

        await addDoc(collection(db,"submissions"),submission);

        form.reset();

        window.location.href="success.html";

    }

    catch(error){

        console.log(error);

        alert("Submission Failed");

    }

});
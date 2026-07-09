import { db } from "./firebase.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

// Get document id from URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// No document id? Go back to admin
if (!id) {
    alert("Invalid Request");
    window.location.replace("admin.html");
}

// Load submission
async function loadSubmission() {

    try {

        const docRef = doc(db, "submissions", id);

        const docSnap = await getDoc(docRef);

        if (!docSnap.exists()) {

            alert("Submission not found.");

            window.location.replace("admin.html");

            return;

        }

        const data = docSnap.data();

        document.getElementById("name").value = data.name || "";

        document.getElementById("regNo").value = data.regNo || "";

        document.getElementById("accessCode").value = data.accessCode || "";

        document.getElementById("activities").value = data.activities || "";

        document.getElementById("environment").value = data.environment || "";

        document.getElementById("interaction").value = data.interaction || "";

        document.getElementById("objects").value = data.objects || "";

        document.getElementById("users").value = data.users || "";

    }

    catch (error) {

        console.error(error);

        alert("Unable to load submission.");

    }

}

loadSubmission();
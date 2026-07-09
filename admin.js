import { db } from "./firebase.js";

import {
    collection,
    query,
    where,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.5.0/firebase-firestore.js";

const loadBtn = document.getElementById("loadBtn");
const searchCode = document.getElementById("searchCode");
const tbody = document.querySelector("#submissionTable tbody");
const total = document.getElementById("totalSubmissions");

loadBtn.addEventListener("click", loadSubmissions);

async function loadSubmissions() {

    const code = searchCode.value.trim();

    if (code.length !== 4) {
        alert("Enter a valid 4-digit Access Code.");
        return;
    }

    tbody.innerHTML = "";
    total.innerText = "0";

    try {

        const q = query(
            collection(db, "submissions"),
            where("accessCode", "==", code)
        );

        const querySnapshot = await getDocs(q);

        total.innerText = querySnapshot.size;

        if (querySnapshot.empty) {

            tbody.innerHTML = `
            <tr>
                <td colspan="4">No submissions found.</td>
            </tr>
            `;

            return;
        }

        const submissions = [];

        querySnapshot.forEach(doc => {

            submissions.push({
                id: doc.id,
                ...doc.data()
            });

        });

        // Sort newest first in JavaScript
        submissions.sort((a, b) => {

            if (!a.createdAt || !b.createdAt) return 0;

            return b.createdAt.seconds - a.createdAt.seconds;

        });

        submissions.forEach(data => {

            let date = "-";

            if (data.createdAt) {
                date = data.createdAt.toDate().toLocaleString();
            }

            tbody.innerHTML += `

            <tr>

                <td>${data.name}</td>

                <td>${data.regNo}</td>

                <td>${date}</td>

                <td>

                    <button class="viewBtn"
                        onclick="viewSubmission('${data.id}')">

                        View Submission

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch(error){

        console.error(error);

        alert(error.message);

    }

}

window.viewSubmission = function(id){

    window.location.href=`view.html?id=${id}`;

}
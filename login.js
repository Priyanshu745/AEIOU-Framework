const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const code = document.getElementById("accessCode").value.trim();

    if(!/^\d{4}$/.test(code)){
        alert("Please enter a valid 4-digit access code.");
        return;
    }

    sessionStorage.setItem("accessCode", code);

    window.location.href="form.html";

});
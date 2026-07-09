// viewCheck.js

if (sessionStorage.getItem("adminLoggedIn") !== "true") {
    window.location.replace("adminLogin.html");
}
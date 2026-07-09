const code = sessionStorage.getItem("accessCode");

if(!code){

    window.location.href="login.html";

}

document.getElementById("accessCode").value = code;
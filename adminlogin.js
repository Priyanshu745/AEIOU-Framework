const ADMIN_PASSWORD = "6590";

const form = document.getElementById("adminLoginForm");

const error = document.getElementById("error");

form.addEventListener("submit",function(e){

e.preventDefault();

const password=document.getElementById("adminPassword").value.trim();

if(password===ADMIN_PASSWORD){

sessionStorage.setItem("adminLoggedIn","true");

window.location.replace("admin.html");

}

else{

error.innerHTML="Incorrect Password";

}

});

// Prevent going back
history.pushState(null,null,location.href);

window.onpopstate=function(){

history.go(1);

};
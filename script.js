const slider = document.querySelector(".slider");
const tabs = document.querySelectorAll(".tab");

function showRegister(){

slider.style.transform = "translateX(-50%)";

tabs[0].classList.remove("active");
tabs[1].classList.add("active");

}

function showLogin(){

slider.style.transform = "translateX(0%)";

tabs[1].classList.remove("active");
tabs[0].classList.add("active");

}

function togglePassword(){

const pass = document.getElementById("password");

if(pass.type === "password"){
pass.type = "text";
}else{
pass.type = "password";
}

}
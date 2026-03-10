
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.querySelector("nav ul");

menuToggle.addEventListener("click", function(){
    navMenu.classList.toggle("show");
});

const darkModeBtn = document.getElementById("darkModeToggle");

darkModeBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event){

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    if(name === "" || email === ""){
        alert("Please fill in Name and Email");
        event.preventDefault();
    }

});
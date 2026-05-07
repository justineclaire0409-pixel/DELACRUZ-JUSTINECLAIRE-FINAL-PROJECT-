// =========================
// LOADER
// =========================

window.addEventListener("load", () => {

const loader = document.getElementById("loader");

setTimeout(() => {
loader.style.opacity = "0";

setTimeout(() => {
loader.style.display = "none";
}, 500);

}, 1500);

});

// =========================
// CUSTOM CURSOR
// =========================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

cursor.style.left = e.clientX + "px";
cursor.style.top = e.clientY + "px";

});

// =========================
// SCROLL REVEAL
// =========================

function revealElements(){

const reveals = document.querySelectorAll(".reveal");

reveals.forEach((element) => {

const windowHeight = window.innerHeight;
const revealTop = element.getBoundingClientRect().top;
const revealPoint = 100;

if(revealTop < windowHeight - revealPoint){
element.classList.add("active");
}

});

}

window.addEventListener("scroll", revealElements);
revealElements();

// =========================
// MOBILE MENU
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {

navLinks.classList.toggle("active");

});

// =========================
// ACTIVE NAVBAR LINK
// =========================

const currentLocation = location.href;
const menuItems = document.querySelectorAll(".nav-links a");

menuItems.forEach(link => {

if(link.href === currentLocation){
link.classList.add("active");
}

});

// =========================
// FLOATING HEARTS
// =========================

function createHeart(){

const heart = document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "♡";

heart.style.left = Math.random() * 100 + "vw";

heart.style.animationDuration =
Math.random() * 3 + 3 + "s";

document.body.appendChild(heart);

setTimeout(() => {
heart.remove();
}, 6000);

}

setInterval(createHeart, 800);

// =========================
// SMOOTH BUTTON HOVER EFFECT
// =========================

const buttons = document.querySelectorAll(".btn");

buttons.forEach(button => {

button.addEventListener("mouseenter", () => {
button.style.transform = "translateY(-5px) scale(1.03)";
});

button.addEventListener("mouseleave", () => {
button.style.transform = "translateY(0) scale(1)";
});

});

// =========================
// PAGE FADE TRANSITION
// =========================

document.body.classList.add("loaded");

// =========================
// OPTIONAL TYPING EFFECT
// =========================

const typingElement = document.querySelector(".typing");

if(typingElement){

const words = [
"Creative Designer",
"Frontend Developer",
"UI/UX Enthusiast",
"Coquette Artist"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect(){

const currentWord = words[wordIndex];

if(isDeleting){

typingElement.textContent =
currentWord.substring(0, charIndex--);

}else{

typingElement.textContent =
currentWord.substring(0, charIndex++);

}

if(!isDeleting && charIndex === currentWord.length){

isDeleting = true;

setTimeout(typeEffect, 1200);

return;

}

if(isDeleting && charIndex === 0){

isDeleting = false;
wordIndex = (wordIndex + 1) % words.length;

}

setTimeout(typeEffect,
isDeleting ? 50 : 100);

}

typeEffect();

}
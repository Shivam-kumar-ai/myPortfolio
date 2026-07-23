// ===== Typing Animation =====

const words = [
    "Student",
    "Web Developer",
    "Frontend Developer",
    "Python Learner"
];


let wordIndex = 0;
let charIndex = 0;
let deleting = false;


const typing = document.getElementById("typing");


function typeEffect(){


    if(!typing) return;


    let currentWord = words[wordIndex];



    if(!deleting){


        typing.textContent = currentWord.substring(0,charIndex + 1);

        charIndex++;



        if(charIndex === currentWord.length){

            deleting = true;

            setTimeout(typeEffect,1200);

            return;

        }



    }else{


        typing.textContent = currentWord.substring(0,charIndex - 1);

        charIndex--;



        if(charIndex === 0){

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

        }


    }



    setTimeout(typeEffect, deleting ? 80 : 150);


}



typeEffect();






// ===== Navbar Background =====


const nav = document.querySelector("nav");


window.addEventListener("scroll",()=>{


    if(window.scrollY > 50){

        nav.style.background="#000";

    }

    else{

        nav.style.background="#111";

    }


});







// ===== Scroll Reveal Animation =====


const reveals = document.querySelectorAll(
    ".reveal, .reveal-border"
);




function revealAnimation(){



    reveals.forEach((element)=>{


        let position = element.getBoundingClientRect().top;

        let screenHeight = window.innerHeight;



        if(position < screenHeight - 120){


            element.classList.add("active");


        }

        else{


            element.classList.remove("active");


        }



    });



}



window.addEventListener(
"scroll",
revealAnimation
);


revealAnimation();








// ===== Active Navbar Link =====


const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav ul li a");



window.addEventListener("scroll",()=>{


let current = "";



sections.forEach(section=>{


let sectionTop = section.offsetTop - 150;



if(pageYOffset >= sectionTop){

current = section.getAttribute("id");

}


});





navLinks.forEach(link=>{


link.classList.remove("active");



if(link.getAttribute("href") === "#"+current){


link.classList.add("active");


}



});



});







// ===== Console Message =====


console.log(
"Welcome to Shivam Kumar Portfolio 🚀"
);

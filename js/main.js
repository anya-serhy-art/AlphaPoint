const slides = document.querySelectorAll(".slide");

let current = 0;

function showSlide(){

    slides.forEach(function(slide){

        slide.classList.remove("active");

    });

    slides[current].classList.add("active");

}

if(window.innerWidth <= 768){

    showSlide();

}

document.querySelector(".next").onclick=function(){

    if(window.innerWidth<=768){

        current++;

        if(current>=slides.length){

            current=0;

        }

        showSlide();

    }

}

document.querySelector(".prev").onclick=function(){

    if(window.innerWidth<=768){

        current--;

        if(current<0){

            current=slides.length-1;

        }

        showSlide();

    }

}

const questions = document.querySelectorAll(".faq-question");

questions.forEach(function(question){

    question.onclick = function(){

        const answer = this.nextElementSibling;

        if(answer.style.display == "block"){

            answer.style.display = "none";

            this.querySelector("span").textContent = "+";

        }
        else{

            answer.style.display = "block";

            this.querySelector("span").textContent = "-";

        }

    };

});
const themeBtn = document.getElementById("theme-btn");

themeBtn.onclick = function(){

    document.body.classList.toggle("dark");

}
const burger = document.querySelector(".burger");

const nav = document.querySelector("nav");

burger.onclick = function(){

    nav.classList.toggle("active");

}
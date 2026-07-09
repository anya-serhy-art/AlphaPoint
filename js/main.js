const slides = document.querySelectorAll(".slide");

document.querySelector(".next").onclick = function(){

    slides.forEach(function(slide){

        slide.style.opacity = "0";

    });

    setTimeout(function(){

        slides.forEach(function(slide){

            slide.style.opacity = "1";

        });

    },300);

}

document.querySelector(".prev").onclick = function(){

    slides.forEach(function(slide){

        slide.style.opacity = "0";

    });

    setTimeout(function(){

        slides.forEach(function(slide){

            slide.style.opacity = "1";

        });

    },300);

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
const lang = {

    ua:{

        title:"Ласкаво просимо до Alpha Point",

        subtitle:"Місце, де ти знайдеш все, що тобі потрібно.",

        button:"Записатися"

    },

    pl:{

        title:"Witamy w Alpha Point",

        subtitle:"Miejsce, w którym znajdziesz wszystko, czego potrzebujesz.",

        button:"Zapisz się"

    },

    en:{

        title:"Welcome to Alpha Point",

        subtitle:"The place where you will find everything you need.",

        button:"Sign Up"

    }

};
function changeLanguage(language){

    document.getElementById("title").textContent =
    lang[language].title;

    document.getElementById("subtitle").textContent =
    lang[language].subtitle;

    document.getElementById("signup-btn").textContent =
    lang[language].button;

}
document.getElementById("ua").onclick=function(){

    changeLanguage("ua");

}

document.getElementById("pl").onclick=function(){

    changeLanguage("pl");

}

document.getElementById("en").onclick=function(){

    changeLanguage("en");

}
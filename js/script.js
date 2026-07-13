/*================================================
ELEMENTS
=================================================*/

const beginButton = document.querySelector(".hero .btn");
const hero = document.querySelector(".hero");
const acceptScreen = document.querySelector(".accept-screen");
const acceptButton = document.querySelector("#acceptBtn");
const envelopeScreen = document.querySelector(".envelope-screen");
const envelope = document.querySelector("#envelope");
const fullLetter = document.querySelector("#fullLetter");
const finalButton = document.querySelector("#finalBtn");
const finalContainer = document.querySelector(".final-message-container");
const finalMessage = document.querySelector("#finalMessage");
const musicToggle = document.querySelector("#musicToggle");
const music = document.querySelector("#bgMusic");
const letterText = document.querySelector("#letterText");

/*=========================================================
TYPEWRITER
=========================================================*/

const message = `Words can't express my gratitude for believing in me even when I didn't believe in myself.
Who would have thought a game would give me something this precious?
I still remember how it started just talking, just getting to know each other on OneStateRP, never once thinking it would turn into this.
You didn't have to teach me anything.
You didn't have to be patient with all my questions or explain things twice, three times, however many times I needed.
But you did.
Every single time.
You confirmed that it's never too late to learn a new skill.
And more than that, you made me know it was never really about the code it was about me and what I was capable of all along.
You saw something in me before I could see it in myself.

Thank you, Anthony. ❤️`;

function typeWriter(text, element, speed = 35) {

    let index = 0;

    element.innerHTML = "";

    function type() {

        if (index < text.length) {

            if (text.charAt(index) === "\n") {

                element.innerHTML += "<br><br>";

            } else {

                element.innerHTML += text.charAt(index);

            }

            index++;

            let delay = speed;
            
      const currentChar = text.charAt(index);

      if (currentChar === "." || currentChar === "!" || currentChar === "?") {

       delay = 500;

}

else if (currentChar === ",") {

    delay = 250;

}

else if (currentChar === "\n") {

    delay = 400;

}

else {

    delay = Math.random() * 30 + 20;

}

setTimeout(type, delay);

        }

        else {

            setTimeout(function () {

                finalContainer.style.opacity = "1";

            }, 2000);

        }

    }

    type();

}

/*=================================================
HERO
=================================================*/


beginButton.addEventListener("click", (e) => {

    e.preventDefault();

    music.volume = 0.3;
    music.play();

    hero.classList.add("fade-out");

    setTimeout( () => {

        hero.style.display = "none";

        acceptScreen.style.display = "flex";

        acceptScreen.classList.add("fade-in");

    }, 800);

});

/*======================================================
ACCEPT BUTTON
======================================================*/


acceptButton.addEventListener("click", function () {
 
    acceptScreen.style.display = "none";

    envelopeScreen.style.display = "flex";
});

/*===================================================
ENVELOPE
===================================================*/


 envelope.addEventListener ("click", function () {

    envelope.classList.add("open");

    setTimeout(function(){

    fullLetter.style.display="flex";

    setTimeout(function(){

       fullLetter.style.opacity="1";

       typeWriter(message, letterText);

       fullLetter.style.transform="scale(1)"; 

    },50);

},1400);

setTimeout(function(){

    envelopeScreen.style.display="none";

},2300);

 });

musicToggle.addEventListener("click",function(){

    if(music.paused){

        music.play();

        musicToggle.textContent="🎵";

    }

    else{

        music.pause();

        musicToggle.textContent="🔇";

    }

});

finalButton.addEventListener("click", function(){

    fullLetter.style.transition = "opacity 1.5s ease";

    fullLetter.style.opacity = "0";

    setTimeout(function(){

        fullLetter.style.display = "none";

        finalMessage.style.display = "flex";

        setTimeout(function(){

            finalMessage.style.opacity = "1";

            launchFirework();

            setInterval(launchFirework,2500);
        },100);

    },1500);

});

const restartBtn = document.querySelector("#restartBtn");

if (restartBtn){
restartBtn.addEventListener("click", function () {
    location.reload();
});
}
/* ==========================
   LOADING SCREEN
========================== */

const loader = document.querySelector("#loader");
const loadingText = document.querySelector("#loadingText");

const messages = [
    "Gathering memories...",
    "Folding the letter...",
    "Lighting the stars...",
    "Almost ready..."
];

let index = 0;

const loadingInterval = setInterval(function () {

    index++;

    if (index < messages.length) {

        loadingText.textContent = messages[index];

    }

}, 1000);

window.addEventListener("load", function () {

    setTimeout(function () {

        loader.style.opacity = "0";

        setTimeout(function () {

            loader.style.display = "none";

            clearInterval(loadingInterval);

        },1000);

    },4000);

});

function launchFirework() {

    const container = document.querySelector("#fireworks");

    const colors = [

        "#FFD700",
        "#60A5FA",
        "#F472B6",
        "#FFFFFF",
        "#A78BFA"

    ];

    const centerX = Math.random() * window.innerWidth;

    const centerY = Math.random() * 300 + 80;

    for(let i = 0; i < 35; i++){

        const spark = document.createElement("div");

        spark.classList.add("spark");

        spark.style.left = centerX + "px";

        spark.style.top = centerY + "px";

        spark.style.background =
            colors[Math.floor(Math.random()*colors.length)];

        const angle = Math.random() * Math.PI * 2;

        const distance = Math.random() * 120 + 50;

        spark.style.setProperty(

            "--x",

            Math.cos(angle) * distance + "px"

        );

        spark.style.setProperty(

            "--y",

            Math.sin(angle) * distance + "px"

        );

        container.appendChild(spark);

        setTimeout(function(){

            spark.remove();

        },1600);

    }

}


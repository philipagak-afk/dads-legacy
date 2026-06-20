console.log("JavaScript is connected");
// // ===============================
// // LOADING SCREEN
// // ===============================

// window.addEventListener("load", () => {

//     const loader = document.getElementById("loader");
//     const content = document.getElementById("content");

//     setTimeout(() => {

//         loader.style.opacity = "0";

//         setTimeout(() => {

//             loader.style.display = "none";
//             content.style.display = "block";

//         }, 1000);


//     }, 2500);

// });



// ===============================
// INTRO GIFT EXPERIENCE
// ===============================

const introGift = document.getElementById("introGift");
const introScreen = document.getElementById("introScreen");
const specialScreen = document.getElementById("specialScreen");
const content = document.getElementById("content");

introGift.addEventListener("click", () => {

    // Hide the gift screen completely
    introScreen.style.display = "none";

    // Show the special message
    specialScreen.style.display = "flex";

    //confetti
    createConfetti();

    // After 1.7 seconds...
    setTimeout(() => {

        specialScreen.style.display = "none";

        // Show main website
        content.style.display = "block";

    }, 1700);

});

function createConfetti(){

    const colors = [
         "#ff1744", // bright red
         "#00e676", // bright green
         "#2979ff", // bright blue
         "#ffea00", // bright yellow
         "#ff4081", // pink
         "#ffffff", // white
         "#ff9100", // orange
         "#d500f9", // purple
         "#00e5ff", // cyan
         "#76ff03", // lime
         "#f50057", // hot pink
         "#651fff", // violet
         "#18ffff", // aqua
         "#ffd740", // gold
         "#ff6d00"  // deep orange
    ];


    for(let i = 0; i < 150; i++){


        let confetti = document.createElement("div");


        confetti.classList.add("confetti");


        // random position across the top

        confetti.style.left =
        Math.random() * 100 + "vw";


        confetti.style.background =
        colors[Math.floor(Math.random() * colors.length)];


        // different falling speeds

        confetti.style.animationDuration =
        (Math.random()*3 + 2) + "s";


        // random shapes

        confetti.style.width =
        Math.random()*8 + 5 + "px";

        confetti.style.height =
        Math.random()*8 + 5 + "px";


        document.body.appendChild(confetti);



        setTimeout(()=>{

            confetti.remove();

        },5000);

    }

}





// GOLD PARTICLES


function createParticles(){


    for(let i=0;i<100;i++){


        let particle=document.createElement("div");


        particle.className="particle";


        particle.style.left=
        Math.random()*100+"vw";


        particle.style.animationDuration=
        Math.random()*3+2+"s";


        document.body.appendChild(particle);


        setTimeout(()=>{

            particle.remove();

        },4000);


    }


}


// ===============================
// TYPING EFFECT
// ===============================

const text = "To the man who wrote the first lines of my story.";

let index = 0;

const typingElement = document.getElementById("typing-text");


function typeText(){

    if(index < text.length){

        typingElement.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeText, 150);

    }

}


setTimeout(typeText,3000);

// ===============================
// ABOUT DAD TYPING EFFECT
// ===============================

const aboutMessage = 
"My father has been my guide, mentor, and source of strength. Through every challenge and success, he has always been there to support and encourage me. His sacrifices, wisdom, and hard work have shaped the person I am becoming today. Every lesson he has taught me and every value he has passed down continues to guide my journey. I may not always say it, but I truly appreciate everything he has done for me.";

let aboutIndex = 0;

const aboutText = document.getElementById("about-text");


function typeAbout(){

    if(aboutIndex < aboutMessage.length){

        aboutText.innerHTML += aboutMessage.charAt(aboutIndex);

        aboutIndex++;

        setTimeout(typeAbout, 120);

    }

}


// Start after page loads
setTimeout(typeAbout, 2000);





// ===============================
// SECRET LETTER
// ===============================

// const button = document.getElementById("showLetter");

// const letter = document.getElementById("letter");


// button.addEventListener("click",()=>{

//     if(letter.style.display === "block"){

//         letter.style.display="none";

//         button.innerHTML="Click To Read My Letter";

//     }

//     else{

//         letter.style.display="block";

//         button.innerHTML="Close Letter ❤️";

//     }

// });

// const giftBox = document.getElementById("giftBox");
// const letter = document.getElementById("letter");


// giftBox.addEventListener("click",()=>{


//     giftBox.classList.add("open-gift");


//     setTimeout(()=>{

//         letter.style.display="block";

//     },500);


// });

// ===============================
// GIFT BOX EXPERIENCE
// ===============================


const giftBox = document.getElementById("giftBox");

const letter = document.getElementById("letter");

const celebration = document.getElementById("celebration");



if(giftBox){


giftBox.addEventListener("click",()=>{


    // gift animation

    giftBox.classList.add("open-gift");



    // show celebration

    celebration.style.display="block";



    // create particles

    createParticles();



    // show letter after celebration

    setTimeout(()=>{

        letter.style.display="block";

    },1500);



});

}



// // ===============================
// // GOLD PARTICLES
// // ===============================


// function createParticles(){


//     for(let i=0; i<80; i++){


//         let particle=document.createElement("div");


//         particle.className="particle";


//         particle.style.left=
//         Math.random()*100+"vw";


//         particle.style.animationDuration=
//         (Math.random()*2+2)+"s";


//         document.body.appendChild(particle);



//         setTimeout(()=>{

//             particle.remove();

//         },3000);


//     }

// }



// ===============================
// TIMELINE SCROLL ANIMATION
// ===============================


const cards = document.querySelectorAll(".timeline-card");


window.addEventListener("scroll",()=>{


    cards.forEach(card=>{


        const position =
        card.getBoundingClientRect().top;


        const screenHeight =
        window.innerHeight;


        if(position < screenHeight - 100){

            card.style.opacity="1";

            card.style.transform="translateX(0)";

        }


    });


});



// ===============================
// INITIAL TIMELINE STYLE
// ===============================


cards.forEach(card=>{

    card.style.opacity="0";

    card.style.transform="translateX(-50px)";

    card.style.transition="0.8s ease";

});
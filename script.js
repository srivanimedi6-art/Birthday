// ==========================
// Happy Birthday Sreeja ❤️
// ==========================

// Hide all cards initially
document.querySelectorAll(".card").forEach(card=>{
    card.style.display="none";
});

// Function to open next section
function nextSection(id){

    document.querySelectorAll(".card").forEach(card=>{
        card.style.display="none";
    });

    const section=document.getElementById(id);

    if(section){

        section.style.display="flex";

        section.scrollIntoView({
            behavior:"smooth"
        });

    }

    // Play music on first click
    const music=document.getElementById("bgmusic");

    if(music.paused){

        music.play().catch(()=>{});

    }

}

// ==========================
// Floating Hearts ❤️
// ==========================

const hearts=document.getElementById("hearts");

const heartSymbols=["💖","💕","💗","💓","💞","🩷"];

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML=heartSymbols[Math.floor(Math.random()*heartSymbols.length)];

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(12+Math.random()*20)+"px";

    heart.style.animationDuration=(6+Math.random()*6)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },12000);

}

// Continuous hearts
setInterval(createHeart,180);


// ==========================
// Sparkles ✨
// ==========================

function sparkle(){

    const star=document.createElement("div");

    star.className="sparkle";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },2500);

}

setInterval(sparkle,250);


// ==========================
// Balloons 🎈
// ==========================

const balloons=["🎈","🎈","🎈","🎈"];

function balloon(){

    const b=document.createElement("div");

    b.className="balloon";

    b.innerHTML=balloons[Math.floor(Math.random()*balloons.length)];

    b.style.left=Math.random()*100+"vw";

    b.style.animationDuration=(10+Math.random()*8)+"s";

    document.body.appendChild(b);

    setTimeout(()=>{

        b.remove();

    },18000);

}

setInterval(balloon,2000);


// ==========================
// Cake Glow 🎂
// ==========================

setInterval(()=>{

    document.querySelectorAll(".cake").forEach(cake=>{

        cake.style.transform="scale(1.05)";

        setTimeout(()=>{

            cake.style.transform="scale(1)";

        },400);

    });

},1000);


// ==========================
// Welcome Animation
// ==========================

window.onload=()=>{

    document.querySelector(".welcome").style.opacity="0";

    setTimeout(()=>{

        document.querySelector(".welcome").style.transition="2s";

        document.querySelector(".welcome").style.opacity="1";

    },300);

};
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");

const restart = document.getElementById("restart");

// ---------- Move NO Button ----------

function moveButton() {

    const maxX = window.innerWidth - noBtn.offsetWidth - 20;
    const maxY = window.innerHeight - noBtn.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// Desktop
document.addEventListener("mousemove", function(e){

    const rect = noBtn.getBoundingClientRect();

    const centerX = rect.left + rect.width/2;
    const centerY = rect.top + rect.height/2;

    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;

    const distance = Math.sqrt(dx*dx + dy*dy);

    if(distance < 170){

        moveButton();

    }

});

// Mobile
document.addEventListener("touchmove",function(){

    moveButton();

});

// Extra protection
noBtn.addEventListener("mouseenter",moveButton);
noBtn.addEventListener("click",moveButton);

// ---------- YES BUTTON ----------

yesBtn.addEventListener("click",()=>{

    page1.classList.add("hidden");

    page2.classList.remove("hidden");

});

// ---------- CONTINUE ----------

restart.addEventListener("click",()=>{

    location.reload();

});
document.body.classList.add("locked");
function viewSurprise(){
  const screen=document.getElementById("welcomeScreen");
  const content=document.getElementById("birthdayContent");
  screen.classList.add("hide");
  content.classList.add("show");
  document.body.classList.remove("locked");
  const music=document.getElementById("birthdayMusic");
  if(music){ music.play().then(()=>{ if(document.getElementById("musicText")){document.getElementById("musicText").innerText="Pause Music";} musicPlaying=true; }).catch(()=>{}); }
  setTimeout(()=>screen.remove(),900);
}
function openLetter(){document.getElementById("letter").scrollIntoView({behavior:"smooth"});}
function showSurprise(){document.getElementById("surpriseMessage").classList.toggle("show");}
const music=document.getElementById("birthdayMusic");let musicPlaying=false;
function toggleMusic(){if(!musicPlaying){music.play();document.getElementById("musicText").innerText="Pause Music";musicPlaying=true;}else{music.pause();document.getElementById("musicText").innerText="Play Music";musicPlaying=false;}}
const birthday=new Date("August 28, 2026 00:00:00").getTime();
function updateCountdown(){const now=Date.now(),difference=birthday-now;if(difference<=0){["days","hours","minutes","seconds"].forEach(id=>document.getElementById(id).innerText="00");document.getElementById("countdownTitle").innerText="It's Your Birthday, Musti! 🎉❤️";return;}document.getElementById("days").innerText=Math.floor(difference/86400000);document.getElementById("hours").innerText=Math.floor(difference%86400000/3600000);document.getElementById("minutes").innerText=Math.floor(difference%3600000/60000);document.getElementById("seconds").innerText=Math.floor(difference%60000/1000);}
updateCountdown();setInterval(updateCountdown,1000);
function openImage(element){document.getElementById("expandedImage").src=element.querySelector("img").src;document.getElementById("imageModal").classList.add("show");}
function closeImage(){document.getElementById("imageModal").classList.remove("show");}
const heartSymbols=["❤️","💕","💗","💖","💓","🌹"];
function createHeart(){const heart=document.createElement("div");heart.className="floating-heart";heart.innerText=heartSymbols[Math.floor(Math.random()*heartSymbols.length)];heart.style.left=Math.random()*100+"vw";heart.style.fontSize=15+Math.random()*25+"px";heart.style.animationDuration=6+Math.random()*7+"s";document.getElementById("hearts").appendChild(heart);setTimeout(()=>heart.remove(),14000);}
setInterval(createHeart,700);
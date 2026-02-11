// Dark Mode Toggle
document.getElementById("darkToggle")?.addEventListener("click", function() {
  document.body.classList.toggle("dark");
});

// Scroll to top
const scrollBtn = document.getElementById("scrollTop");
window.onscroll = function() {
  if (document.documentElement.scrollTop > 100) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};
scrollBtn?.addEventListener("click", function(){
  window.scrollTo({top:0, behavior:"smooth"});
});

// Live Score Simulation
let runs = 120;
setInterval(function(){
  runs += Math.floor(Math.random()*3);
  const scoreEl = document.getElementById("score");
  if(scoreEl){
    scoreEl.innerText = "India " + runs + "/3 (15.2)";
  }
}, 3000);

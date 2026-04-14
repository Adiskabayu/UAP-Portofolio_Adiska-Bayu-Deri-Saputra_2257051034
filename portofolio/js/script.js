function toggleMenu(){
  let menu = document.getElementById("mobileMenu");
  if(menu) menu.classList.toggle("hidden");
}

function toggleDark(){
  document.body.classList.toggle("invert");
}

window.addEventListener("load", function(){
  let text = "Frontend Developer | UI Designer";
  let i = 0;

  function type(){
    let el = document.getElementById("typing");
    if(el && i < text.length){
      el.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, 50);
    }
  }

  type();
});

function reveal(){
  let elements = document.querySelectorAll(".reveal");

  elements.forEach(el => {
    let top = el.getBoundingClientRect().top;
    let windowHeight = window.innerHeight;

    if(top < windowHeight - 100){
      el.classList.add("opacity-100","translate-y-0");
    }
  });
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);


document.addEventListener("click", function(e){
  let ripple = document.createElement("span");

  ripple.style.position = "absolute";
  ripple.style.width = "20px";
  ripple.style.height = "20px";
  ripple.style.background = "rgba(255,255,255,0.5)";
  ripple.style.borderRadius = "50%";
  ripple.style.left = e.clientX + "px";
  ripple.style.top = e.clientY + "px";
  ripple.style.transform = "scale(0)";
  ripple.style.transition = "0.6s";

  document.body.appendChild(ripple);

  setTimeout(()=>{
    ripple.style.transform = "scale(10)";
    ripple.style.opacity = "0";
  },10);

  setTimeout(()=>{
    ripple.remove();
  },600);
});


let cursor = document.createElement("div");

cursor.style.position = "fixed";
cursor.style.width = "15px";
cursor.style.height = "15px";
cursor.style.background = "#3b82f6";
cursor.style.borderRadius = "50%";
cursor.style.pointerEvents = "none";
cursor.style.boxShadow = "0 0 20px #3b82f6";
cursor.style.zIndex = "9999";

document.body.appendChild(cursor);

document.addEventListener("mousemove", function(e){
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});
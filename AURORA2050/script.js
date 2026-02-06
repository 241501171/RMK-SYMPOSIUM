// Loader
window.addEventListener("load",()=>{
setTimeout(()=>{
document.getElementById("loader").style.display="none";
},3000);
});

// Filter
function filterNews(category){
const cards=document.querySelectorAll(".card");
cards.forEach(card=>{
if(category==="all"){
card.style.display="block";
}
else{
if(card.classList.contains(category)){
card.style.display="block";
}
else{
card.style.display="none";
}
}
});
}

// Search
document.getElementById("search").addEventListener("keyup",function(){
let value=this.value.toLowerCase();
let cards=document.querySelectorAll(".card");
cards.forEach(card=>{
if(card.innerText.toLowerCase().includes(value)){
card.style.display="block";
}
else{
card.style.display="none";
}
});
});

// Slider
let slides=document.querySelectorAll(".slide");
let index=0;
setInterval(()=>{
slides.forEach(s=>s.classList.remove("active"));
index=(index+1)%slides.length;
slides[index].classList.add("active");
},3000);

// Modal
function openModal(card){
document.getElementById("modal").style.display="flex";
document.getElementById("modalTitle").innerText=
card.querySelector("h3").innerText;
}

function closeModal(){
document.getElementById("modal").style.display="none";
}

// Bookmark
function bookmark(event){
event.stopPropagation();
alert("Article Bookmarked!");
}

// Optional Aurora Glow Pulse
setInterval(()=>{
document.body.style.filter="brightness(1.05)";
setTimeout(()=>{
document.body.style.filter="brightness(1)";
},600);
},5000);

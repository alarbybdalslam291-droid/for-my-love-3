window.onload = () => {

setTimeout(() => {

document.getElementById("loader").style.display = "none";

},2500);

};

const text =
"I made this website especially for you ❤️";

let i = 0;

function typing(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,70);

}

}

typing();

// حركة بسيطة للكروت

const cards = document.querySelectorAll(".reason-card");

cards.forEach(card => {

card.addEventListener("mousemove",()=>{

card.style.transform="scale(1.08) rotate(2deg)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="scale(1) rotate(0deg)";

});

});

/*================ Hearts Animation ================*/

const heartsContainer =
document.getElementById("hearts-container");

function createHeart(){

const heart =
document.createElement("div");

heart.className="floating-heart";

heart.innerHTML="❤️";

heart.style.left=
Math.random()*100+"%";

heart.style.fontSize=
Math.random()*25+20+"px";

heart.style.animationDuration=
Math.random()*5+4+"s";

heartsContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,250);
/*================ Gift =================*/

const gift =
document.getElementById("giftBox");

const message =
document.getElementById("giftMessage");

gift.onclick=()=>{

gift.classList.add("open");

setTimeout(()=>{

message.style.display="block";

},700);

}
/*================ GAME =================*/

const area = document.getElementById("gameArea");
const scoreText = document.getElementById("score");

let score = 0;

function createGameHeart(){

const heart = document.createElement("div");

heart.className = "game-heart";

heart.innerHTML = "❤️";

heart.style.left = Math.random()*90 + "%";

heart.style.top = Math.random()*85 + "%";

heart.onclick = function(){

score++;

scoreText.innerHTML = score;

heart.remove();

};

area.appendChild(heart);

setTimeout(()=>{

heart.remove();

},2500);

}

setInterval(createGameHeart,800);
/*================ Quiz ================*/

const questions=[

{
q:"إيه لوني المفضل؟",
a:["أسود","أبيض","أزرق"],
c:0
},

{
q:"أكتر حاجة بحبها فيكي؟",
a:["ابتسامتك","تليفونك","شنطتك"],
c:0
},

{
q:"أنا بحبك قد إيه؟",
a:["شوية","كتير","ملوش نهاية ❤️"],
c:2
}

];

let current=0;
let correct=0;

const q=document.getElementById("question");
const ans=document.getElementById("answers");
const res=document.getElementById("result");

function loadQuestion(){

q.innerHTML=questions[current].q;

ans.innerHTML="";

questions[current].a.forEach((text,index)=>{

const btn=document.createElement("button");

btn.className="answer";

btn.innerHTML=text;

btn.onclick=()=>{

if(index===questions[current].c){

correct++;

}

document.querySelectorAll(".answer").forEach(b=>{

b.disabled=true;

});

};

ans.appendChild(btn);

});

}

loadQuestion();

document.getElementById("nextQuestion").onclick=()=>{

current++;

if(current<questions.length){

loadQuestion();

}else{

q.style.display="none";

ans.style.display="none";

document.getElementById("nextQuestion").style.display="none";

res.innerHTML="❤️ نتيجتك: "+correct+" / "+questions.length;

}

};
/*================ Secret Messages ================*/

const envelopes = document.querySelectorAll(".envelope");

envelopes.forEach((box)=>{

box.addEventListener("click",()=>{

box.classList.toggle("open");

});

});
/*================ Wish Tree =================*/

document.querySelectorAll(".wish").forEach(card=>{

card.addEventListener("click",()=>{

card.classList.toggle("active");

});

});
/*================ Final Button =================*/

document.getElementById("loveBtn").onclick = () => {

    alert("❤️ بحبك فشخ يمرا ❤️");

};
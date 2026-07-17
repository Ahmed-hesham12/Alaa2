const btn=document.getElementById("loveBtn");

btn.onclick=function(){

document.body.innerHTML=`

<div style="height:100vh;display:flex;justify-content:center;align-items:center;flex-direction:column;background:#18080f;color:white;font-family:Cairo;text-align:center;">

<h1 style="font-size:55px;">بحبك اوي ❤️</h1>

<p style="font-size:25px;margin-top:20px;">

وهفضل احبك العمر كله ❤️

</p>

</div>

`;

for(let i=0;i<120;i++){

let heart=document.createElement("div");

heart.innerHTML="❤️";

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-50px";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animation="fall 6s linear forwards";

document.body.appendChild(heart);

}

};
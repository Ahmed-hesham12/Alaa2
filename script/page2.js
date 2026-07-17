// =========================
// تاريخ بداية العلاقة
// غير التاريخ ده
// =========================

const startDate = new Date("2025-04-26T00:00:00");

function updateLoveTimer(){

const now = new Date();

let years = now.getFullYear() - startDate.getFullYear();
let months = now.getMonth() - startDate.getMonth();
let days = now.getDate() - startDate.getDate();

if(days < 0){

months--;

const lastMonth = new Date(now.getFullYear(), now.getMonth(),0);

days += lastMonth.getDate();

}

if(months < 0){

years--;

months +=12;

}

const diff = now - startDate;

const hours = Math.floor((diff/(1000*60*60))%24);

const minutes = Math.floor((diff/(1000*60))%60);

const seconds = Math.floor((diff/1000)%60);

document.getElementById("years").innerHTML=years;
document.getElementById("months").innerHTML=months;
document.getElementById("days").innerHTML=days;
document.getElementById("hours").innerHTML=hours;
document.getElementById("minutes").innerHTML=minutes;
document.getElementById("seconds").innerHTML=seconds;

}

updateLoveTimer();

setInterval(updateLoveTimer,1000);

// =========================
// ظهور الصور أثناء النزول
// =========================

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.2
});

document.querySelectorAll(".photo-card").forEach(card=>{

observer.observe(card);

});
"use strict";
let interation = document.querySelector('h1');

interation.addEventListener('click', function(e) 
{
    e.target.innerText = "Космос ждет!";
    e.target.style.color = "#00d4ff"
});
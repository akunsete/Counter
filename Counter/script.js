"use strict";
const value = document.getElementById("Value");
const resetBtn = document.getElementById("Reset");
const increaseBtn = document.getElementById("Increase");
const decreaseBtn = document.getElementById("Decrease");

//Value untuk skor:
let score = 0;

increaseBtn.addEventListener('click', function(){
    score += 1;
    value.textContent = score;
});

resetBtn.addEventListener('click', function(){
    score = 0;
    value.textContent = score;
})

decreaseBtn.addEventListener('click', function(){
    score -= 1;
    value.textContent = score;
})
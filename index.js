//  Number-based Problems

//  1) Print numbers from 1 to 100.
for(let i = 1; i <= 100; i++){
    console.log(i);
}

//  2) Print only even numbers from 1 to 100.
for(let i = 1; i <= 100; i++){
    if(i % 2 === 0){
        console.log(i);
    }
}

//  3) Print only odd numbers from 1 to 100.
for(let i = 1; i <= 100; i++){
    if(i % 2 !== 0){
        console.log(i);
    }
}

//  4) Print the multiplication table of any number.
for(let i = 3; i <= 3; i++){
    for(let j = 1; j <= 10; j++){
        console.log(i + " x " + j + " = " + i * j );
    }
}

//  5) Find the sum of first N natural numbers.
var num = 10;
var add = 0;
for(let i = 1; i <= num; i++){
    add = add + i;
}
console.log(add);

//  6) Find the sum of even numbers up to N.
var num = 10;
var add = 0;
for(let i = 1; i <= num; i++){
    if(i % 2 === 0){
        add = add + i;
    }
}
console.log(add);

//  7) Find the sum of odd numbers up to N.
var num = 10;
var add = 0;
for(let i = 1; i <= num; i++){
    if(i % 2 !== 0){
        add = add + i;
    }
}
console.log(add);

//  8) Find the factorial of a number.
var fact = 1;
var num = 10;
for(let i = 1; i <= num; i++){
    fact = fact * i;
}
console.log(fact);

//  9) Print all prime numbers between 1 and 100.
for(let num = 2; num <= 100; num++){
    var isPrime = true;
    for(i = 2; i <= 100; i++){
        if(num % i === 0){
            isPrime = false;
            break;
        }
    }
    if(isPrime){
        console.log(num);
    }
}

//  DOM
//  To control elements
//  1)
let revo = document.getElementById("revo");
revo.onclick = () => {
    revo.src = "Pics/Revo (2).jpg";
}

//  2)
let newPara = document.querySelector("#newPara");
let paraBtn = document.getElementById("paraBtn");   
paraBtn.onclick = () => {
    newPara.style.display = "block";
    paraBtn.style.display = "none";
}

//  Level 3: Events
//  1)
let eventRevo = document.getElementById("revoOfEvent");
eventRevo.onmouseover = () => {
    eventRevo.src = "Pics/Revo (2).jpg";
}
eventRevo.onmouseout = () => {
    eventRevo.src = "Pics/Revo (1).png";
}

//  2)
let list = document.getElementById("list");
let listBtn = document.querySelector("#listBtn");
listBtn.onclick = () => {
    let addLi = document.createElement("li");
    let addTextLi = document.createTextNode("Python");
    addLi.appendChild(addTextLi);
    list.appendChild(addLi);   
}

// Level 4: A little Advanced
// 1)
let counter = document.getElementById("counter");
let incrementCounter = document.getElementById("incrementBtn");
let decrementCounter = document.getElementById("decrementBtn");
let resetBtn = document.getElementById("resetBtn");
let count = 0;
incrementCounter.onclick = () => {
    ++count;
    counter.innerText = count;
}
decrementCounter.onclick = () => {
    --count;
    counter.innerText = count;
}
resetBtn.onclick = () => {
    count = 0;
    counter.innerText = count;
}

// 2)
let formName = document.getElementById("formName");
let nameBtn = document.getElementById("nameBtn");
let nameDisplay = document.getElementById("nameDisplay");
nameBtn.onclick = () => {
    event.preventDefault();
    nameDisplay.innerHTML = formName.value;
    formName.value = "";
}

// 3)
let toggleDiv = document.getElementById("toggleDiv");
let toggleText = document.getElementById("toggleP");
let lightToggleBtn = document.getElementById("lightToggleBtn");
let darkToggleBtn = document.getElementById("darkToggleBtn");
let defaultBgColor = toggleDiv.style.backgroundColor = "silver";

lightToggleBtn.onclick = () => {
    toggleDiv.style.backgroundColor = "silver";
    toggleText.style.color = "#000";
    darkToggleBtn.style.backgroundColor = "#000";
    darkToggleBtn.style.color = "#fff";
}

darkToggleBtn.onclick = () => {
    toggleDiv.style.backgroundColor = "#000";
    toggleText.style.color = "#fff";
    darkToggleBtn.style.backgroundColor = "silver";
    darkToggleBtn.style.color = "#000";
}
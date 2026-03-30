const number = document.getElementById("counting-num");

const incbutton= document.getElementById("increase");

const dcbutton= document.getElementById("decrease");

const rebutton= document.getElementById("reset");

let count = 0;

number.textContent = count;


function increasecount() {

 count++; // count = count + 1

 number.textContent = count; // 숫자 변화 반영

}

function decreasecount() {

    count--; // count = count + 1
   
    number.textContent = count; // 숫자 변화 반영
   
   }

   function reset() {

    count=0; // count = count + 1
   
    number.textContent = count; // 숫자 변화 반영
   
   }
incbutton.addEventListener("click", increasecount);
dcbutton.addEventListener("click", decreasecount);
rebutton.addEventListener("click", reset);
const inputslider = document.querySelector("#lengthSlider"); // this for length contol 
const  inputvalue = document.querySelector("#lengthValue");  // this for length contol 

const passwordDisplay = document.querySelector(".display-section");
const lengthsection = document.querySelector(".length-section");
const strengthsection = document.querySelector(".strength-section");
const strengthsection1   = document.querySelector(".strength-box");
const button = document.querySelector(".generate-btn");
const uppercase = document.querySelector("#uppercase");
const lowercase = document.querySelector("#lowercase");
const number   = document.querySelector("#number");
const symbol = document.querySelector("#number");
const checkbox = document.querySelectorAll(".type");
const symboles  = '~!@#$%^&*()_+';


// let password = "";
// let passwordlength = 10 ;
let checkcount = 1 ;


function handelslider(){
    const currentValue =inputslider.value;
  inputvalue.textContent = currentValue;
    
}
inputslider.addEventListener('input', handelslider);

handelslider();


function setindicator(color){
 strengthsection1 .style.backgroundcolor = color;
      
}


function getrandomintiger(min , max ){

 return Math.floor(Math.random() * (min - max)) + min ; 

}


function getrandomnumber(){
    return getrandomintiger(0 , 9 );
}


function getrandomeuppercase(){
   return  String.fromCharCode(getrandomintiger(65,91))
}

function getrandomelowercase(){
   return String.fromCharCode(getrandomintiger(69,122));
}


function getrandomsymbol(){
  const radnum = getrandomintiger(0 , symboles.length); 
  return symbols.chartAt(radnum);
}

// Real-time Currency Converter

// Fetch real-time exchange rates from an API (e.g., https://api.exchangerate-api.com).

// Allow users to convert amounts between two selected currencies.

// Display the converted amount dynamically.

let num=document.querySelector('#number');
let Country1=document.querySelector('#option1');
let Country2=document.querySelector('#option2');
let Btn=document.querySelector('#btn');
let msg=document.querySelector('#message');

async function foo(){
    let promise=await fetch();
    let response=await promise.json();
    console.log(response.conversion_rates);
   let options=response.conversion_rates
      let out="";
    for(let elem in options){
      out+=`<option value="${elem}">${elem}</option>`;
     }
     Country1.innerHTML=out;
     Country2.innerHTML=out;
    
}
foo();
Btn.addEventListener('click',()=>{
    let value1=Country1.value;
    let value2=Country2.value
    fetch()
    .then((response)=>response.json())
    .then((value)=> converter(value)

)

    
})
function converter(value){
    let input =number.value
    let ans = input*value.conversion_rate
    msg.textContent=ans;
}

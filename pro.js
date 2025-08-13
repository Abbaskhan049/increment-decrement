let button=document.querySelectorAll(".button");
let display=document.querySelector(".display");



 button.forEach((button)=>{
    button.addEventListener("click",()=>{
        if(button.textContent.trim()==="Increment"){
           display.textContent=Number(display.textContent)+1;
        }
        else if(button.textContent.trim()==="Decrement"){
            display.textContent=Number(display.textContent)-1;
        }
        else{
            display.textContent="0";
        }
    });
});
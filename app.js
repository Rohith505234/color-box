let input=document.querySelector("input");
let btn=document.querySelector("button");
let box=document.querySelector("#box");

btn.addEventListener("click",function(){
    box.style.backgroundColor=input.value;
    btn.style.backgroundColor=input.value;
    input.value="";
})


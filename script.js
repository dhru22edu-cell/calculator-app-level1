let input = document.getElementById("input");
let screen = document.querySelector("#screen");
let btn = document.querySelectorAll(".btn");

for(const item of btn){
    item.addEventListener("click", (e) =>{
        let btnText = e.target.innerText;

        //clear the screen before entering new expression.
        if(input.value){
            input.value = "";
            screen.value = "";
        }
        //condition to erase the screen if c is clicked.
        if(btnText === "AC"){
            btnText = "";
            screen.value = "";
        }
        if(btnText === "÷")
        {
            btnText="/";
        }
        if(btnText === "×")
        {
            btnText="*";
        }
        

    
        screen.value = screen.value +btnText;

    })
}

const returnEval = (arg) =>{
    return eval(`"use strict"; (${arg})`);
}
const getresult = () =>{
    input.value = screen.value;
    screen.value = returnEval(screen.value);
}

const backspace = () => {
    screen.value = screen.value.substring(0, screen.value.length - 1);
}

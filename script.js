

let display = document.getElementById("display")


function appenddisplay(opp){
    display.value += opp
}

function cleardisplay(){
    display.value = ""
}

function del(){
    display.value = display.value.replalceAll(display.value.charAt(-1)," ")
}
let answer;
function calculate(){
    try{
        display.value = eval(display.value)
    }
    catch(error){
        display.value = "Error!"
    }
}

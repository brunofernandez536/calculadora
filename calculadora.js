document.getElementById("display").innerText = "";

let num1 = "";
let num2 = "";
let operacion = "";
let resultado = 0;


const btnNum1 = document.querySelector("#num1");
const btnNum2 = document.querySelector("#num2");
const btnNum3 = document.querySelector("#num3");
const btnNum4 = document.querySelector("#num4");
const btnNum5 = document.querySelector("#num5");
const btnNum6 = document.querySelector("#num6");
const btnNum7 = document.querySelector("#num7");
const btnNum8 = document.querySelector("#num8");
const btnNum9 = document.querySelector("#num9");
const btnNum0 = document.querySelector("#num0");
const btnOpSum = document.querySelector("#opSum");
const btnOpResta = document.querySelector("#opResta");
const btnOpMult = document.querySelector("#opMult");
const btnOpDiv = document.querySelector("#opDiv");
const btnIgual = document.querySelector("#igual");
const btnLimpiar = document.querySelector("#limpiar");

function asignarNumero(numero) {
    if (operacion === "") {
        num1 += numero;
    } else {
        num2 += numero;
    }
}   
btnNum1.addEventListener("click", function(){
    document.getElementById("display").innerText += "1";
    asignarNumero("1");
})

btnNum2.addEventListener("click", function(){
    document.getElementById("display").innerText += "2";
    asignarNumero("2");
})
btnNum3.addEventListener("click", function(){
    document.getElementById("display").innerText += "3";
    asignarNumero("3");
})
btnNum4.addEventListener("click", function(){
    document.getElementById("display").innerText += "4";
    asignarNumero("4");
})
btnNum5.addEventListener("click", function(){
    document.getElementById("display").innerText += "5";
    asignarNumero("5");
})
btnNum6.addEventListener("click", function(){
    document.getElementById("display").innerText += "6";
    asignarNumero("6");
})
btnNum7.addEventListener("click", function(){
    document.getElementById("display").innerText += "7";
    asignarNumero("7");
})
btnNum8.addEventListener("click", function(){
    document.getElementById("display").innerText += "8";
    asignarNumero("8");
})
btnNum9.addEventListener("click", function(){
    document.getElementById("display").innerText += "9";
    asignarNumero("9");
})
btnNum0.addEventListener("click", function(){
    document.getElementById("display").innerText += "0";
    asignarNumero("0");
})

btnOpSum.addEventListener("click", function(){
    operacion = "+";
    document.getElementById("display").innerText += "+";

}
)

btnOpResta.addEventListener("click", function(){
    operacion = "-";
    document.getElementById("display").innerText += "-";
}
)

btnOpMult.addEventListener("click", function(){
    operacion = "*";
    document.getElementById("display").innerText += "*";
}   
)

btnOpDiv.addEventListener("click", function(){
    operacion = "/";
    document.getElementById("display").innerText += "/";
}
)

function calcular(num1, num2, operacion) {
    
    switch(operacion) {
        case"+":
            resultado = parseInt(num1) + parseInt(num2);
            break;
        case "-":
            resultado = parseInt(num1) - parseInt(num2);
            break;
        case "*":
            resultado = parseInt(num1) * parseInt(num2);
            break;
        case "/":
            resultado = parseInt(num1) / parseInt(num2);
            break;
    }
    document.getElementById("display").innerText = resultado;
}

btnIgual.addEventListener("click", function(){
    calcular(num1, num2, operacion);
})

btnLimpiar.addEventListener("click", function(){
    document.getElementById("display").innerText = "";
    num1 = "";
    num2 = "";
    operacion = "";
    resultado = 0;
})   
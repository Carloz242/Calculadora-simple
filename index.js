const calcular = () => {

    const num1Element = document.getElementById("num1");
    const num2Element = document.getElementById("num2");
    const num1 = parseFloat(num1Element.value);
    const num2 = parseFloat(num2Element.value);
    const operator = document.getElementById("operator-btn").value;
    const resultInput = document.getElementById("result-input");

    let result;

if (!isNaN(num1) && !isNaN(num2)) {
    if (operator === "+"){
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "x") {
        result = num1 * num2;
    } else if (operator === "/") {
        result = num1 / num2;
    } 
    resultInput.value = result;
} else {
    alert("Ingrese números");
    num1Element.value = "";
    num2Element.value = "";
    resultInput.value = "Resultado"
}

}

const calcularBtn = document.getElementById("result-btn");
calcularBtn.addEventListener("click", calcular);



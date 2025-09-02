function calculate() {
    let number = document.getElementById("number").value;
    let number2 = document.getElementById("number2").value;
    let total = document.getElementById("total");

     if (number === "", number2 === "", isNaN(number), isNaN(number2)) {
        alert ("⚠️ Please enter valid numbers in both fields.");
        return;
    }

    console.log(number, number2);
    total.value = Number(number) * Number (number2);
    console.log(total)
}

function clearDisplay() {
    document.getElementById("number").value = "";
    document.getElementById("number2").value = "";
    document.getElementById("total").value = "";
}

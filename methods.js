const display = document.getElementById("display")

let firstValue = null
let operator = null
let waitingForSecond = false

function updateDisplay(value) {
    display.textContent = value
}

function inputNumber(number) {
    if (waitingForSecond) {
        updateDisplay(number)
        waitingForSecond = false
    } else {
 updateDisplay(display.textContent === "0" ? number : display.textContent + number)
    }
}

function inputDecimal() {
    if (!display.textContent.includes(".")) {
        updateDisplay(display.textContent + ".")
    }
}

function handleOperator(nextOperator) {
    const currentValue = parseFloat(display.textContent)

    if (operator && waitingForSecond) {
        operator = nextOperator
        return
    }

    if (firstValue === null) {
        firstValue = currentValue
    } else if (operator) {
        const result = calculate(firstValue, currentValue, operator)
        updateDisplay(result)
        firstValue = result
    }

    operator = nextOperator
    waitingForSecond = true
}

function calculate(a, b, operator) {
    if (operator === "+") return a + b
    if (operator === "-") return a - b
    if (operator === "*") return a * b
    if (operator === "÷") return a / b
}

function clearAll() {
    updateDisplay("0")
    firstValue = null
    operator = null
    waitingForSecond = false
}

document.getElementById("zero").onclick = () => inputNumber("0")
document.getElementById("one").onclick = () => inputNumber("1")
document.getElementById("two").onclick = () => inputNumber("2")
document.getElementById("three").onclick = () => inputNumber("3")
document.getElementById("four").onclick = () => inputNumber("4")
document.getElementById("five").onclick = () => inputNumber("5")
document.getElementById("six").onclick = () => inputNumber("6")
document.getElementById("seven").onclick = () => inputNumber("7")
document.getElementById("eight").onclick = () => inputNumber("8")
document.getElementById("nine").onclick = () => inputNumber("9")

document.getElementById("decimal").onclick = inputDecimal
document.getElementById("add").onclick = () => handleOperator("+")
document.getElementById("subtract").onclick = () => handleOperator("-")
document.getElementById("multiply").onclick = () => handleOperator("*")
document.getElementById("divide").onclick = () => handleOperator("÷")

document.getElementById("equals").onclick = () => {
    if (operator && firstValue !== null) {
        const result = calculate(firstValue, parseFloat(display.textContent), operator)
        updateDisplay(result)
        firstValue = null
        operator = null
    }
}

document.getElementById("clear").onclick = clearAll

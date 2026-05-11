function calculate({firstNumber,lastNumberNumber, operator}){
    let result = 0
    switch(operator){
        case "+": 
        return result = Number(firstNumber) + Number(lastNumber) 
        break;
        case "-":
        return result = Number(firstNumber) - Number(lastNumber) 
        break;
        case "*": 
        return result = Number(firstNumber) * Number(lastNumber) 
        break;
        case "/":
        return result = Number(firstNumber) / Number(lastNumber)
    }
}
let firstNumber = ''
let lastNumber = ''
let operator = ''

const buttons = document.querySelectorAll('button')
buttons.forEach(btn => {
    btn.addEventListener('click', function setOperands(){
    let buttonContent = btn.textContent

    if(btn.className.includes('number')){
        firstNumber += buttonContent
    }if (btn.className.includes('operator')) {
        operator += buttonContent
        lastNumber = firstNumber
        firstNumber = ''
    }if (btn.className.includes('result')) {

       console.log(calculate({firstNumber: firstNumber, lastNumberNumber: lastNumber, operator: operator}))
    }

    
})
})


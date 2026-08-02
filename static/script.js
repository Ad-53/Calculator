const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const numberButtons = document.querySelectorAll('.num');
const operatorButtons = document.querySelectorAll('.op');
const equalsButton = document.getElementById('equals');
const clearButton = document.getElementById('clear');
const backspaceButton = document.getElementById('backspace');

// These three values are what get sent to the backend
let number1 = '';
let number2 = '';
let operation = '';

let result = '';

const opSymbols = {
  '+': '+',
  '-': '−',
  '*': '×',
  '/': '÷'
};

numberButtons.forEach(button => {
  button.addEventListener('click', () => {
    if (result != ''){clearResult();}
    const value = button.dataset.value;

    if (operation === '') {
      number1 += value;
    } else {
      number2 += value;
    }

    updateDisplay();
  });
});

operatorButtons.forEach(button => {
  button.addEventListener('click', () => {
    if (result != ''){clearResult();}    
    if (number1 === '' || operation !== '') return;

    operation = button.dataset.value;
    updateDisplay();
  });
});

clearButton.addEventListener('click', () => {
  number1 = '';
  number2 = '';
  operation = '';
  result = '';
  updateDisplay();
});

backspaceButton.addEventListener('click', () => {
  if (result != ''){clearResult();}
  if (operation === '') {
    number1 = number1.slice(0, -1);
  } else if (number2 !== '') {
    number2 = number2.slice(0, -1);
  } else {
    operation = '';
  }
  updateDisplay();
});

equalsButton.addEventListener('click', async() => {
  if (number1 === '' || operation === '' || number2 === '') return;
  const payload = {
    numA:number1,
    numB:number2,
    operator:operation
  };
  try{
    const response = await fetch('/api/calculate', {
      method:'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    result = data.result;
  } catch(error) {
    result = `ERROR: ${error}`;
  }
  updateDisplay()
  clearInput()
});

function updateDisplay() {
  if (result == ''){
    const opDisplay = operation ? opSymbols[operation] : '';
    expressionEl.textContent = `${number1} ${opDisplay} ${number2}`.trim();
    resultEl.textContent = number1 === '' ? '0' : (operation === '' ? number1 : (number2 === '' ? number1 : `${number1}${opDisplay}${number2}`));
  }else{
    resultEl.textContent = result;
  }  
}

function clearInput(){
  number1 = '';
  number2 = '';
  operation = '';
}

function clearResult(){
  result = ''
}
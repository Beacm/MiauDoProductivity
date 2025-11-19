// Calculator Management
let calculatorState = {
    currentValue: '0',
    previousValue: '',
    operation: null,
    waitingForNewValue: false
};

function initializeCalculator(windowId) {
    const calculatorContainer = document.getElementById(`${windowId}-content`);
    
    calculatorContainer.innerHTML = `
        <div class="calculator-container">
            <div class="calculator-display">
                <div class="calculator-previous">${calculatorState.previousValue}</div>
                <div class="calculator-current" id="calculator-display">${calculatorState.currentValue}</div>
            </div>
            <div class="calculator-buttons">
                <button class="calc-btn clear" data-action="clear">C</button>
                <button class="calc-btn clear" data-action="clear-entry">CE</button>
                <button class="calc-btn operation" data-action="backspace">⌫</button>
                <button class="calc-btn operation" data-operation="/">÷</button>
                
                <button class="calc-btn number" data-number="7">7</button>
                <button class="calc-btn number" data-number="8">8</button>
                <button class="calc-btn number" data-number="9">9</button>
                <button class="calc-btn operation" data-operation="*">×</button>
                
                <button class="calc-btn number" data-number="4">4</button>
                <button class="calc-btn number" data-number="5">5</button>
                <button class="calc-btn number" data-number="6">6</button>
                <button class="calc-btn operation" data-operation="-">−</button>
                
                <button class="calc-btn number" data-number="1">1</button>
                <button class="calc-btn number" data-number="2">2</button>
                <button class="calc-btn number" data-number="3">3</button>
                <button class="calc-btn operation" data-operation="+">+</button>
                
                <button class="calc-btn number zero" data-number="0">0</button>
                <button class="calc-btn number" data-number=".">.</button>
                <button class="calc-btn equals" data-action="calculate">=</button>
            </div>
        </div>
    `;
    
    // Add event listeners to calculator buttons
    document.querySelectorAll('.calc-btn').forEach(button => {
        button.addEventListener('click', handleCalculatorButtonClick);
    });
}

function handleCalculatorButtonClick(e) {
    const button = e.target;
    const action = button.getAttribute('data-action');
    const number = button.getAttribute('data-number');
    const operation = button.getAttribute('data-operation');
    
    if (number !== null) {
        inputNumber(number);
    } else if (operation !== null) {
        inputOperation(operation);
    } else if (action !== null) {
        handleAction(action);
    }
    
    updateCalculatorDisplay();
}

function inputNumber(num) {
    if (calculatorState.waitingForNewValue) {
        calculatorState.currentValue = num;
        calculatorState.waitingForNewValue = false;
    } else {
        calculatorState.currentValue = calculatorState.currentValue === '0' ? num : calculatorState.currentValue + num;
    }
}

function inputOperation(op) {
    if (calculatorState.previousValue !== '' && calculatorState.operation && !calculatorState.waitingForNewValue) {
        calculate();
    }
    
    calculatorState.previousValue = calculatorState.currentValue;
    calculatorState.operation = op;
    calculatorState.waitingForNewValue = true;
}

function handleAction(action) {
    switch (action) {
        case 'clear':
            calculatorState.currentValue = '0';
            calculatorState.previousValue = '';
            calculatorState.operation = null;
            calculatorState.waitingForNewValue = false;
            break;
        case 'clear-entry':
            calculatorState.currentValue = '0';
            break;
        case 'backspace':
            if (calculatorState.currentValue.length > 1) {
                calculatorState.currentValue = calculatorState.currentValue.slice(0, -1);
            } else {
                calculatorState.currentValue = '0';
            }
            break;
        case 'calculate':
            calculate();
            break;
    }
}

function calculate() {
    if (calculatorState.operation === null || calculatorState.waitingForNewValue) {
        return;
    }
    
    const prev = parseFloat(calculatorState.previousValue);
    const current = parseFloat(calculatorState.currentValue);
    let result;
    
    switch (calculatorState.operation) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = prev / current;
            break;
        default:
            return;
    }
    
    calculatorState.currentValue = result.toString();
    calculatorState.previousValue = '';
    calculatorState.operation = null;
    calculatorState.waitingForNewValue = true;
}

function updateCalculatorDisplay() {
    const display = document.getElementById('calculator-display');
    if (display) {
        display.textContent = calculatorState.currentValue;
    }
}
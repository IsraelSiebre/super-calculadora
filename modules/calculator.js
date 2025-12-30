const CalculatorModule = {
    display: null,
    
    init() {
        this.display = document.querySelector("#output");
        this.loadCalculator();
    },
    
    loadCalculator() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <input type="text" id="output" disabled>
            <div id="buttons">
                <div id="row3" class="row">
                    <button id="clear" onclick="CalculatorModule.clearDisplay()">C</button>
                    <button id="perc" onclick="CalculatorModule.percent()">%</button>
                    <button id="pow" onclick="CalculatorModule.addValue('^')">^</button>
                    <button id="sqrt" onclick="CalculatorModule.addValue('√')">√</button>
                </div>
                <div id="row4" class="row">
                    <button id="bt7" onclick="CalculatorModule.addValue('7')">7</button>
                    <button id="bt8" onclick="CalculatorModule.addValue('8')">8</button>
                    <button id="bt9" onclick="CalculatorModule.addValue('9')">9</button>
                    <button id="mult" onclick="CalculatorModule.addValue('x')">X</button>
                </div>
                <div id="row5" class="row">
                    <button id="bt4" onclick="CalculatorModule.addValue('4')">4</button>
                    <button id="bt5" onclick="CalculatorModule.addValue('5')">5</button>
                    <button id="bt6" onclick="CalculatorModule.addValue('6')">6</button>
                    <button id="sub" onclick="CalculatorModule.addValue('-')">-</button>
                </div>
                <div id="row6" class="row">
                    <button id="bt1" onclick="CalculatorModule.addValue('1')">1</button>
                    <button id="bt2" onclick="CalculatorModule.addValue('2')">2</button>
                    <button id="bt3" onclick="CalculatorModule.addValue('3')">3</button>
                    <button id="ad" onclick="CalculatorModule.addValue('+')">+</button>
                </div>
                <div id="row7" class="row">
                    <button id="div" onclick="CalculatorModule.addValue('÷')">÷</button>
                    <button id="btzero" onclick="CalculatorModule.addValue('0')">0</button>
                    <button id="dot" onclick="CalculatorModule.addValue('.')">.</button>
                    <button id="calculate" onclick="CalculatorModule.calculate()">=</button>
                </div>
            </div>
        `;
        
        // Atualizar referência ao display
        this.display = document.querySelector("#output");
    },
    
    addValue(value) {
        if (this.display) {
            this.display.value += value;
        }
    },
    
    clearDisplay() {
        if (this.display) {
            this.display.value = '';
        }
    },
    
    percent() {
        if (this.display && this.display.value) {
            this.display.value = this.display.value / 100;
        }
    },
    
    calculate() {
        if (!this.display) return;
        
        let expression = this.display.value;
        expression = expression.replace("x", "*");
        expression = expression.replace("÷", "/");
        expression = expression.replace("^", "**");

        if (expression.includes("√")) {
            let index_sqrt = expression.indexOf("√");
            let index_numf;
            let slice_expression = expression.slice(index_sqrt + 1);

            const operators = ["+", "-", "*", "/", "**"];
            for (let index = 0; index < slice_expression.length; index++) {
                if (operators.includes(slice_expression[index])) {
                    index_numf = index;
                    break;
                }
            }

            let sqrt_num = slice_expression.slice(0, index_numf);
            expression = expression.replace(`√${sqrt_num}`, Math.sqrt(sqrt_num));
        }

        try {
            const result = eval(expression);
            this.display.value = result;
        } catch (error) {
            this.display.value = 'Erro';
        }
    }
};
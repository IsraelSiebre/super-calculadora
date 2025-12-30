const ShapesModule = {
    
    // ===== FUNÇÕES PRINCIPAIS DE CARREGAMENTO =====
    
    load() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <div class="shape-container">
                <button id="right-triangle" class="shape-button" onclick="ShapesModule.loadRightTriangle()">Triângulo Retângulo</button>
            </div>
            <div class="shape-container">
                <button id="triangle" class="shape-button" onclick="ShapesModule.loadTriangle()">Triângulo</button>
                <button id="square" class="shape-button" onclick="ShapesModule.loadSquare()">Quadrado</button>
            </div>
            <div class="shape-container">
                <button id="rectangle" class="shape-button" onclick="ShapesModule.loadRectangle()">Retângulo</button>
                <button id="pentagon" class="shape-button" onclick="ShapesModule.loadPentagon()">Pentagono</button>
            </div>
            <div class="shape-container">
                <button id="trapezio" class="shape-button" onclick="ShapesModule.loadTrapezoid()">Trapézio</button>
                <button id="circle" class="shape-button" onclick="ShapesModule.loadCircle()">Circulo</button>
            </div>
        `;
    },
    
    // ===== TRIÂNGULO =====
    
    loadTriangle() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <div id="container-shape">
                <div id="container1-triangle">
                    <div id="triangle-texta">A</div>
                    <div><div id="shape-triangle"><div></div></div></div>
                    <div id="triangle-textc">C</div>
                </div>
                <div id="triangle-textb">B</div>
            </div>
            <div id="input-containers">
                <input style="margin-top: 10px;" type="number" id="sideatriangle" placeholder="Lado A" onchange="ShapesModule.calculateTriangle()">
                <input style="margin-top: 10px;" type="number" id="sidebtriangle" placeholder="Lado B" onchange="ShapesModule.calculateTriangle()">
                <input style="margin-top: 10px;" type="number" id="sidectriangle" placeholder="Lado C" onchange="ShapesModule.calculateTriangle()">
            </div>
            <div id="button-containers">
                <button onclick="ShapesModule.clearTriangle()">Limpar</button>
            </div>
            <div id="result-containers">
                <div id="ap-container">
                    <div class="container-result"><span>Área: <br><span id="area-triangle">0</span></span></div>
                    <div class="container-result"><span>Perímetro: <br><span id="perimetro-triangle">0</span></span></div>
                </div>
                <div id="container-triangle-angle">
                    <div class="container-result"><span>Ângulo AB: <br><span id="angle-ab-triangle">0</span></span></div>
                    <div class="container-result"><span>Ângulo BC: <br><span id="angle-bc-triangle">0</span></span></div>
                    <div class="container-result"><span>Ângulo AC: <br><span id="angle-ac-triangle">0</span></span></div>
                </div>
            </div>
        `;
    },
    
    calculateTriangle() {
        const a = Number(document.getElementById("sideatriangle").value);
        const b = Number(document.getElementById("sidebtriangle").value);
        const c = Number(document.getElementById("sidectriangle").value);

        if (a && b && c) {
            const s = (a + b + c) / 2;
            const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
            const perimetro = a + b + c;
            const angle_ab = ((Math.acos((a ** 2 + b ** 2 - c ** 2) / (2 * a * b))) / Math.PI) * 180;
            const angle_bc = ((Math.acos((b ** 2 + c ** 2 - a ** 2) / (2 * b * c))) / Math.PI) * 180;
            const angle_ac = ((Math.acos((a ** 2 + c ** 2 - b ** 2) / (2 * a * c))) / Math.PI) * 180;

            document.getElementById("area-triangle").innerHTML = area.toFixed(2);
            document.getElementById("perimetro-triangle").innerHTML = perimetro.toFixed(2);
            document.getElementById("angle-ab-triangle").innerHTML = angle_ab.toFixed(2);
            document.getElementById("angle-bc-triangle").innerHTML = angle_bc.toFixed(2);
            document.getElementById("angle-ac-triangle").innerHTML = angle_ac.toFixed(2);
        }
    },
    
    clearTriangle() {
        document.getElementById("sideatriangle").value = "";
        document.getElementById("sidebtriangle").value = "";
        document.getElementById("sidectriangle").value = "";
        document.getElementById("area-triangle").innerHTML = "0";
        document.getElementById("perimetro-triangle").innerHTML = "0";
        document.getElementById("angle-ab-triangle").innerHTML = "0";
        document.getElementById("angle-bc-triangle").innerHTML = "0";
        document.getElementById("angle-ac-triangle").innerHTML = "0";
    },
    
    // ===== QUADRADO =====
    
    loadSquare() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <div id="container-shape">
                <div id="square-shapel"><div id="black-squarel"></div><div id="blue-borderl"></div></div>
            </div>
            <div id="input-containers">
                <input type="number" id="input-square" onchange="ShapesModule.calculateSquare()">
                <select id="select-square" class="shape-select" onchange="ShapesModule.selectSquare()">
                    <option value="side">Lado</option>
                    <option value="area">Área</option>
                    <option value="perimetro">Perímetro</option>
                </select>
            </div>
            <div id="button-containers">
                <button onclick="ShapesModule.clearSquare()">Limpar</button>
            </div>
            <div id="result-containers">
                <div id="ap-container">
                    <div class="container-result"><span id="square-title-result1">Área: <br><span id="result1-square">0</span></span></div>
                    <div class="container-result"><span id="square-title-result2">Perímetro: <br><span id="result2-square">0</span></span></div>
                </div>
            </div>
        `;
    },
    
    selectSquare() {
        const select = document.getElementById("select-square");
        const title1 = document.getElementById("square-title-result1");
        const title2 = document.getElementById("square-title-result2");
        const container = document.getElementById("container-shape");

        if (select.value === "side") {
            title1.innerHTML = `Área: <br><span id="result1-square">0</span>`;
            title2.innerHTML = `Perímetro: <br><span id="result2-square">0</span>`;
            container.innerHTML = `<div id="square-shapel"><div id="black-squarel"></div><div id="blue-borderl"></div></div>`;
        } else if (select.value === "area") {
            title1.innerHTML = `Lado: <br><span id="result1-square">0</span>`;
            title2.innerHTML = `Perímetro: <br><span id="result2-square">0</span>`;
            container.innerHTML = `<div id="square-shapea"></div>`;
        } else if (select.value === "perimetro") {
            title1.innerHTML = `Lado: <br><span id="result1-square">0</span>`;
            title2.innerHTML = `Área: <br><span id="result2-square">0</span>`;
            container.innerHTML = `<div id="square-shapep"><div id="black-squarep"></div></div>`;
        }

        if (document.getElementById("input-square").value) {
            this.calculateSquare();
        }
    },
    
    calculateSquare() {
        const input = Number(document.getElementById("input-square").value);
        const select = document.getElementById("select-square");
        
        if (!input) return;
        
        let result1, result2;
        
        if (select.value === "side") {
            result1 = input ** 2;
            result2 = input * 4;
        } else if (select.value === "area") {
            result1 = Math.sqrt(input);
            result2 = result1 * 4;
        } else if (select.value === "perimetro") {
            result1 = input / 4;
            result2 = (input / 4) ** 2;
        }
        
        document.getElementById("result1-square").innerHTML = result1.toFixed(2);
        document.getElementById("result2-square").innerHTML = result2.toFixed(2);
    },
    
    clearSquare() {
        document.getElementById("input-square").value = "";
        document.getElementById("result1-square").innerHTML = "0";
        document.getElementById("result2-square").innerHTML = "0";
    },
    
    // ===== RETÂNGULO =====
    
    loadRectangle() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <div id="container-shape">
                <div id="cs-rectangle">
                    <div id="cs-rectangle2">
                        <div id="rectangle-texta">A</div>
                        <div id="shape-rectangle"><div id="black-rectangle"></div></div>
                    </div>
                    <div id="rectangle-textb">B</div>
                </div>
            </div>
            <div id="input-containers">
                <input type="number" id="sidearectangle" placeholder="Lado A" onchange="ShapesModule.calculateRectangle()">
                <input type="number" id="sidebrectangle" placeholder="Lado B" onchange="ShapesModule.calculateRectangle()">
            </div>
            <div id="button-containers">
                <button onclick="ShapesModule.clearRectangle()">Limpar</button>
            </div>
            <div id="result-containers">
                <div id="ap-container">
                    <div class="container-result"><span>Área: <br><span id="area-rectangle">0</span></span></div>
                    <div class="container-result"><span>Perímetro: <br><span id="perimetro-rectangle">0</span></span></div>
                </div>
            </div>
        `;
    },
    
    calculateRectangle() {
        const sidea = Number(document.getElementById("sidearectangle").value);
        const sideb = Number(document.getElementById("sidebrectangle").value);

        if (sidea && sideb) {
            const area = sidea * sideb;
            const perimetro = sidea * 2 + sideb * 2;

            document.getElementById("area-rectangle").innerHTML = area.toFixed(2);
            document.getElementById("perimetro-rectangle").innerHTML = perimetro.toFixed(2);
        }
    },
    
    clearRectangle() {
        document.getElementById("sidearectangle").value = "";
        document.getElementById("sidebrectangle").value = "";
        document.getElementById("area-rectangle").innerHTML = "0";
        document.getElementById("perimetro-rectangle").innerHTML = "0";
    },
    
    // ===== TRAPÉZIO =====
    
    loadTrapezoid() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <div id="container-shape">
                <div id="container-trapezio">
                    <div id="trapezio-texta">A</div>
                    <div id="shape-trapezio"><div id="black-trapezio"><div id="white-line"><div id="trapezio-texth">H</div></div></div></div>
                    <div id="trapezio-textb">B</div> 
                </div>  
            </div>
            <div id="input-containers">
                <input type="number" id="sideatrapezio" placeholder="Lado A" onchange="ShapesModule.calculateTrapezoid()">
                <input type="number" id="sidebtrapezio" placeholder="Lado B" onchange="ShapesModule.calculateTrapezoid()">
                <input type="number" id="alturatrapezio" placeholder="Altura" onchange="ShapesModule.calculateTrapezoid()">
            </div>
            <div id="button-containers">
                <button onclick="ShapesModule.clearTrapezoid()">Limpar</button>
            </div>
            <div id="result-containers">
                <div id="ap-container">
                    <div class="container-result"><span>Área: <br><span id="area-trapezio">0</span></span></div>
                    <div class="container-result"><span>Perímetro: <br><span id="perimetro-trapezio">0</span></span></div>
                </div>
            </div>
        `;
    },
    
    calculateTrapezoid() {
        const a = Number(document.getElementById("sideatrapezio").value);
        const b = Number(document.getElementById("sidebtrapezio").value);
        const h = Number(document.getElementById("alturatrapezio").value);

        if (a && b && h) {
            const area = ((a + b) * h) / 2;
            const s = Math.sqrt((((b - a) / 2) ** 2) + (h ** 2));
            const perimetro = (2 * s) + a + b;

            document.getElementById("area-trapezio").innerHTML = area.toFixed(2);
            document.getElementById("perimetro-trapezio").innerHTML = perimetro.toFixed(2);
        }
    },
    
    clearTrapezoid() {
        document.getElementById("sideatrapezio").value = "";
        document.getElementById("sidebtrapezio").value = "";
        document.getElementById("alturatrapezio").value = "";
        document.getElementById("area-trapezio").innerHTML = "0";
        document.getElementById("perimetro-trapezio").innerHTML = "0";
    },
    
    // ===== CÍRCULO =====
    
    loadCircle() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <div id="container-shape">
                <div id="shape-circler"><div><div></div></div></div>
            </div>
            <div id="input-containers">
                <input type="number" id="input-circle" onchange="ShapesModule.calculateCircle()">
                <select id="select-circle" class="shape-select" onchange="ShapesModule.selectCircle()">
                    <option value="raio">Raio</option>
                    <option value="diametro">Diâmetro</option>
                    <option value="area">Área</option>
                    <option value="circ">Circunferência</option>
                </select>
            </div>
            <div id="button-containers">
                <button onclick="ShapesModule.clearCircle()">Limpar</button>
            </div>
            <div id="result-containers">
                <div id="ap-container">
                    <div class="container-result"><span id="circle-title-result1">Diâmetro: <br><span id="result1-circle">0</span></span></div>
                    <div class="container-result"><span id="circle-title-result2">Área: <br><span id="result2-circle">0</span></span></div>
                </div>
                <div id="ap-container2">
                    <div class="container-result"><span id="circle-title-result3">Circunferência: <br><span id="result3-circle">0</span></span></div>
                </div>
            </div>
        `;
    },
    
    selectCircle() {
        const select = document.getElementById("select-circle");
        const title1 = document.getElementById("circle-title-result1");
        const title2 = document.getElementById("circle-title-result2");
        const title3 = document.getElementById("circle-title-result3");
        const container = document.getElementById("container-shape");

        if (select.value === "raio") {
            title1.innerHTML = `Diâmetro: <br><span id="result1-circle">0</span>`;
            title2.innerHTML = `Área: <br><span id="result2-circle">0</span>`;
            title3.innerHTML = `Circunferência: <br><span id="result3-circle">0</span>`;
            container.innerHTML = `<div id="shape-circler"><div><div></div></div></div>`;
        } else if (select.value === "diametro") {
            title1.innerHTML = `Raio: <br><span id="result1-circle">0</span>`;
            title2.innerHTML = `Área: <br><span id="result2-circle">0</span>`;
            title3.innerHTML = `Circunferência: <br><span id="result3-circle">0</span>`;
            container.innerHTML = `<div id="shape-circled"><div><div></div></div></div>`;
        } else if (select.value === "area") {
            title1.innerHTML = `Raio: <br><span id="result1-circle">0</span>`;
            title2.innerHTML = `Diâmetro: <br><span id="result2-circle">0</span>`;
            title3.innerHTML = `Circunferência: <br><span id="result3-circle">0</span>`;
            container.innerHTML = `<div id="shape-circlea"></div>`;
        } else if (select.value === "circ") {
            title1.innerHTML = `Raio: <br><span id="result1-circle">0</span>`;
            title2.innerHTML = `Diâmetro: <br><span id="result2-circle">0</span>`;
            title3.innerHTML = `Área: <br><span id="result3-circle">0</span>`;
            container.innerHTML = `<div id="shape-circlec"><div></div></div>`;
        }

        if (document.getElementById("input-circle").value) {
            this.calculateCircle();
        }
    },
    
    calculateCircle() {
        const input = Number(document.getElementById("input-circle").value);
        const select = document.getElementById("select-circle");
        
        if (!input) return;
        
        let result1, result2, result3;
        
        if (select.value === "raio") {
            result1 = input * 2;
            result2 = Math.PI * (input ** 2);
            result3 = 2 * Math.PI * input;
        } else if (select.value === "diametro") {
            result1 = input / 2;
            result2 = Math.PI * ((input / 2) ** 2);
            result3 = 2 * Math.PI * (input / 2);
        } else if (select.value === "area") {
            result1 = Math.sqrt((input / Math.PI));
            result2 = Math.sqrt((input / Math.PI)) * 2;
            result3 = 2 * Math.PI * (Math.sqrt((input / Math.PI)));
        } else if (select.value === "circ") {
            result1 = input / (2 * Math.PI);
            result2 = (input / (2 * Math.PI)) * 2;
            result3 = Math.PI * ((input / (2 * Math.PI)) ** 2);
        }
        
        document.getElementById("result1-circle").innerHTML = result1.toFixed(2);
        document.getElementById("result2-circle").innerHTML = result2.toFixed(2);
        document.getElementById("result3-circle").innerHTML = result3.toFixed(2);
    },
    
    clearCircle() {
        document.getElementById("input-circle").value = "";
        document.getElementById("result1-circle").innerHTML = "0";
        document.getElementById("result2-circle").innerHTML = "0";
        document.getElementById("result3-circle").innerHTML = "0";
    },
    
    // ===== PENTÁGONO =====
    
    loadPentagon() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <div id="container-shape">
                <div id="shape-pentagonl"><div id="black-pentagonl"></div><div id="blue-rowl"></div></div>
            </div>
            <div id="input-containers">
                <input type="number" id="input-pentagono" onchange="ShapesModule.calculatePentagon()">
                <select id="select-pentagono" class="shape-select" onchange="ShapesModule.selectPentagon()">
                    <option value="side">Lado</option>
                    <option value="area">Área</option>
                    <option value="perimetro">Perímetro</option>
                </select>
            </div>
            <div id="button-containers">
                <button onclick="ShapesModule.clearPentagon()">Limpar</button>
            </div>
            <div id="result-containers">
                <div id="ap-container">
                    <div class="container-result"><span id="pentagono-title-result1">Área: <br><span id="result1-pentagono">0</span></span></div>
                    <div class="container-result"><span id="pentagono-title-result2">Perímetro: <br><span id="result2-pentagono">0</span></span></div>
                </div>
            </div>
        `;
    },
    
    selectPentagon() {
        const select = document.getElementById("select-pentagono");
        const title1 = document.getElementById("pentagono-title-result1");
        const title2 = document.getElementById("pentagono-title-result2");
        const container = document.getElementById("container-shape");

        if (select.value === "side") {
            title1.innerHTML = `Área: <br><span id="result1-pentagono">0</span>`;
            title2.innerHTML = `Perímetro: <br><span id="result2-pentagono">0</span>`;
            container.innerHTML = `<div id="shape-pentagonl"><div id="black-pentagonl"></div><div id="blue-rowl"></div></div>`;
        } else if (select.value === "area") {
            title1.innerHTML = `Lado: <br><span id="result1-pentagono">0</span>`;
            title2.innerHTML = `Perímetro: <br><span id="result2-pentagono">0</span>`;
            container.innerHTML = `<div id="shape-pentagona"></div>`;
        } else if (select.value === "perimetro") {
            title1.innerHTML = `Lado: <br><span id="result1-pentagono">0</span>`;
            title2.innerHTML = `Área: <br><span id="result2-pentagono">0</span>`;
            container.innerHTML = `<div id="shape-pentagonp"><div></div></div>`;
        }

        if (document.getElementById("input-pentagono").value) {
            this.calculatePentagon();
        }
    },
    
    calculatePentagon() {
        const input = Number(document.getElementById("input-pentagono").value);
        const select = document.getElementById("select-pentagono");
        
        if (!input) return;
        
        let result1, result2;
        
        if (select.value === "side") {
            result1 = (input ** 2) * (5 * (Math.tan((54 * Math.PI) / 180) / 4));
            result2 = input * 5;
        } else if (select.value === "area") {
            result1 = Math.sqrt(1 / ((5 * Math.tan((54 * Math.PI) / 180)) / 4));
            result2 = (Math.sqrt(1 / ((5 * Math.tan((54 * Math.PI) / 180)) / 4))) * 5;
        } else if (select.value === "perimetro") {
            result1 = input / 5;
            result2 = ((input / 5) ** 2) * (5 * (Math.tan((54 * Math.PI) / 180) / 4));
        }
        
        document.getElementById("result1-pentagono").innerHTML = result1.toFixed(2);
        document.getElementById("result2-pentagono").innerHTML = result2.toFixed(2);
    },
    
    clearPentagon() {
        document.getElementById("input-pentagono").value = "";
        document.getElementById("result1-pentagono").innerHTML = "0";
        document.getElementById("result2-pentagono").innerHTML = "0";
    },
    
    // ===== TRIÂNGULO RETÂNGULO =====
    
    loadRightTriangle() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <div id="container-shape">
                <div id="container1rt">
                    <div id="rttexta">A</div>
                    <div><div id="shape-rt"><div></div></div></div>
                </div>
                <div id="rttextb">B</div>
            </div>
            <div id="idinput-containerrt">
                <div class="input-containerrt">
                    <input class="inputrt" type="number" id="input1rt" onchange="ShapesModule.calculateRightTriangle()">
                    <select id="select1rt" class="shape-select" onchange="ShapesModule.selectRightTriangle()">
                        <option value="sidea">Lado A</option>
                        <option value="sideb">Lado B</option>
                        <option value="hipo">Hipotenusa</option>
                    </select>
                </div>
                <div class="input-containerrt">
                    <input type="number" id="input2rt" onchange="ShapesModule.calculateRightTriangle()">
                    <select id="select2rt" class="shape-select" onchange="ShapesModule.selectRightTriangle()">
                        <option value="sideb">Lado B</option>
                        <option value="sidea">Lado A</option>
                        <option value="hipo">Hipotenusa</option>
                        <option value="anglea">Ângulo A</option>
                        <option value="angleb">Ângulo B</option>
                    </select>
                </div>
            </div>
            <div id="button-containers">
                <button onclick="ShapesModule.clearRightTriangle()">Limpar</button>
            </div>
            <div id="result-containers">
                <div id="ap-container">
                    <div class="container-result"><span>Área: <br><span id="area-rt">0</span></span></div>
                    <div class="container-result"><span>Perímetro: <br><span id="perimetro-rt">0</span></span></div>
                </div>
                <div id="container-triangle-angle">
                    <div class="container-result"><span id="titletr1">Hipotenusa: <br><span id="result1">0</span></span></div>
                    <div class="container-result"><span id="titletr2">Ângulo A: <br><span id="result2">0</span></span></div>
                    <div class="container-result"><span id="titletr3">Ângulo B: <br><span id="result3">0</span></span></div>
                </div>
            </div>
        `;
    },
    
    selectRightTriangle() {
        const select1 = document.getElementById("select1rt");
        const select2 = document.getElementById("select2rt");
        const result1 = document.getElementById("titletr1");
        const result2 = document.getElementById("titletr2");
        const result3 = document.getElementById("titletr3");

        if (select1.value === select2.value) {
            alert('Não é possível calcular o triângulo!');
            this.clearRightTriangle();
            return;
        }

        // Atualizar títulos baseado na seleção
        const combinations = {
            "sidea-sideb": ["Hipotenusa: <br><span id='result1'>0</span>", "Ângulo A: <br><span id='result2'>0</span>", "Ângulo B: <br><span id='result3'>0</span>"],
            "sidea-hipo": ["Lado B: <br><span id='result1'>0</span>", "Ângulo A: <br><span id='result2'>0</span>", "Ângulo B: <br><span id='result3'>0</span>"],
            "sidea-anglea": ["Lado B: <br><span id='result1'>0</span>", "Hipotenusa: <br><span id='result2'>0</span>", "Ângulo B: <br><span id='result3'>0</span>"],
            "sidea-angleb": ["Lado B: <br><span id='result1'>0</span>", "Hipotenusa: <br><span id='result2'>0</span>", "Ângulo A: <br><span id='result3'>0</span>"],
            "sideb-sidea": ["Hipotenusa: <br><span id='result1'>0</span>", "Ângulo A: <br><span id='result2'>0</span>", "Ângulo B: <br><span id='result3'>0</span>"],
            "sideb-hipo": ["Lado A: <br><span id='result1'>0</span>", "Ângulo A: <br><span id='result2'>0</span>", "Ângulo B: <br><span id='result3'>0</span>"],
            "sideb-anglea": ["Lado A: <br><span id='result1'>0</span>", "Hipotenusa: <br><span id='result2'>0</span>", "Ângulo B: <br><span id='result3'>0</span>"],
            "sideb-angleb": ["Lado A: <br><span id='result1'>0</span>", "Hipotenusa: <br><span id='result2'>0</span>", "Ângulo A: <br><span id='result3'>0</span>"],
            "hipo-sidea": ["Lado B: <br><span id='result1'>0</span>", "Ângulo A: <br><span id='result2'>0</span>", "Ângulo B: <br><span id='result3'>0</span>"],
            "hipo-sideb": ["Lado A: <br><span id='result1'>0</span>", "Ângulo A: <br><span id='result2'>0</span>", "Ângulo B: <br><span id='result3'>0</span>"],
            "hipo-anglea": ["Lado A: <br><span id='result1'>0</span>", "Lado B: <br><span id='result2'>0</span>", "Ângulo B: <br><span id='result3'>0</span>"],
            "hipo-angleb": ["Lado A: <br><span id='result1'>0</span>", "Lado B: <br><span id='result2'>0</span>", "Ângulo A: <br><span id='result3'>0</span>"]
        };

        const key = `${select1.value}-${select2.value}`;
        if (combinations[key]) {
            result1.innerHTML = combinations[key][0];
            result2.innerHTML = combinations[key][1];
            result3.innerHTML = combinations[key][2];
        }

        this.calculateRightTriangle();
    },
    
    calculateRightTriangle() {
        const input1 = Number(document.getElementById("input1rt").value);
        const input2 = Number(document.getElementById("input2rt").value);
        const select1 = document.getElementById("select1rt").value;
        const select2 = document.getElementById("select2rt").value;

        if (!input1 || !input2) return;

        let result1, result2, result3, area, perimetro;

        // Lógica de cálculo para cada combinação
        if (select1 === "sidea" && select2 === "sideb") {
            result1 = Math.sqrt((input1 ** 2) + (input2 ** 2));
            result2 = (180 * Math.asin(input2 / result1)) / Math.PI;
            result3 = (180 * Math.asin(input1 / result1)) / Math.PI;
            area = (input1 * input2) / 2;
            perimetro = input1 + input2 + result1;
        } else if (select1 === "sidea" && select2 === "hipo") {
            result1 = Math.sqrt((input2 ** 2) - (input1 ** 2));
            result2 = (180 * Math.asin(result1 / input2)) / Math.PI;
            result3 = (180 * Math.asin(input1 / input2)) / Math.PI;
            area = (input1 * result1) / 2;
            perimetro = input1 + result1 + input2;
        } else if (select1 === "sidea" && select2 === "anglea") {
            result1 = Math.tan(input2 * Math.PI / 180) * input1;
            result2 = Math.sqrt((input1 ** 2) + (result1 ** 2));
            result3 = 180 - input2 - 90;
            area = (result1 * input1) / 2;
            perimetro = input1 + result1 + result2;
        } else if (select1 === "sidea" && select2 === "angleb") {
            result1 = input1 / Math.tan(input2 * Math.PI / 180);
            result2 = Math.sqrt((input1 ** 2) + (result1 ** 2));
            result3 = 180 - 90 - input2;
            area = (result1 * input1) / 2;
            perimetro = input1 + result1 + result2;
        } else if (select1 === "sideb" && select2 === "sidea") {
            result1 = Math.sqrt((input2 ** 2) + (input1 ** 2));
            result2 = (180 * Math.asin(input1 / result1)) / Math.PI;
            result3 = (180 * Math.asin(input2 / result1)) / Math.PI;
            area = (input2 * input1) / 2;
            perimetro = input2 + input1 + result1;
        } else if (select1 === "sideb" && select2 === "hipo") {
            result1 = Math.sqrt((input2 ** 2) - (input1 ** 2));
            result2 = (180 * Math.asin(input1 / input2)) / Math.PI;
            result3 = (180 * Math.asin(result1 / input2)) / Math.PI;
            area = (result1 * input1) / 2;
            perimetro = input1 + input2 + result1;
        } else if (select1 === "sideb" && select2 === "anglea") {
            result1 = input1 / Math.tan(input2 * Math.PI / 180);
            result2 = Math.sqrt((input1 ** 2) + (result1 ** 2));
            result3 = 180 - 90 - input2;
            area = (input1 * result1) / 2;
            perimetro = (result1) + input1 + result2;
        } else if (select1 === "sideb" && select2 === "angleb") {
            result1 = Math.tan(input2 * Math.PI / 180) * input1;
            result2 = Math.sqrt((input1 ** 2) + (result1 ** 2));
            result3 = 180 - 90 - input2;
            area = (input1 * result1) / 2;
            perimetro = input1 + result1 + result2;
        } else if (select1 === "hipo" && select2 === "sidea") {
            result1 = Math.sqrt((input1 ** 2) - (input2 ** 2));
            result2 = (180 * Math.asin(result1 / input1)) / Math.PI;
            result3 = (180 * Math.asin(input2 / input1)) / Math.PI;
            area = (input2 * result1) / 2;
            perimetro = input1 + input2 + result1;
        } else if (select1 === "hipo" && select2 === "sideb") {
            result1 = Math.sqrt((input1 ** 2) - (input2 ** 2));
            result2 = (180 * Math.asin(input2 / input1)) / Math.PI;
            result3 = (180 * Math.asin(result1 / input1)) / Math.PI;
            area = (result1 * input2) / 2;
            perimetro = input1 + input2 + result1;
        } else if (select1 === "hipo" && select2 === "anglea") {
            result1 = input1 * Math.cos(input2 * Math.PI / 180);
            result2 = input1 * Math.sin(input2 * Math.PI / 180);
            result3 = 180 - 90 - input2;
            area = (result1 * result2) / 2;
            perimetro = result1 + result2 + input1;
        } else if (select1 === "hipo" && select2 === "angleb") {
            result1 = input1 * Math.sin(input2 * Math.PI / 180);
            result2 = input1 * Math.cos(input2 * Math.PI / 180);
            result3 = 180 - 90 - input2;
            area = (result2 * result1) / 2;
            perimetro = result1 + result2 + input1;
        }

        // Atualizar resultados
        if (result1 !== undefined) {
            document.getElementById("result1").innerHTML = result1.toFixed(2);
            document.getElementById("result2").innerHTML = result2.toFixed(2);
            document.getElementById("result3").innerHTML = result3.toFixed(2);
            document.getElementById("area-rt").innerHTML = area.toFixed(2);
            document.getElementById("perimetro-rt").innerHTML = perimetro.toFixed(2);
        }
    },
    
    clearRightTriangle() {
        document.getElementById("input1rt").value = "";
        document.getElementById("input2rt").value = "";
        document.getElementById("result1").innerHTML = "0";
        document.getElementById("result2").innerHTML = "0";
        document.getElementById("result3").innerHTML = "0";
        document.getElementById("area-rt").innerHTML = "0";
        document.getElementById("perimetro-rt").innerHTML = "0";
    }
};
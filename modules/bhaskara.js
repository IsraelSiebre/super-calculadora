const BhaskaraModule = {
    load() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <div id="input-containerx">
                <input type="number" placeholder="a" name="a" id="a">
                <input type="number" placeholder="b" name="b" id="b">
                <input type="number" placeholder="c" name="c" id="c">
            </div>
            <div id="button-containerx">
                <button id="bt-calcular" onclick="BhaskaraModule.calculate()">Calcular</button>
                <button id="bt-limpar" onclick="BhaskaraModule.clear()">Limpar</button>
            </div>
            <div id="resultx" class="hide">
                <div class="container-resultx" id="div-juros"><span>Delta: <br><span id="delta"></span></span></div>
                <div class="container-resultx" id="div-total"><span>X1: <br><span id="x1"></span></span></div>
                <div class="container-resultx" id="div-total"><span>X2: <br><span id="x2"></span></span></div>
            </div>
        `;
    },
    
    clear() {
        document.getElementById("a").value = "";
        document.getElementById("b").value = "";
        document.getElementById("c").value = "";
        document.getElementById("resultx").classList.add("hide");
    },
    
    calculate() {
        const a = Number(document.getElementById("a").value);
        const b = Number(document.getElementById("b").value);
        const c = Number(document.getElementById("c").value);

        if (!a || !b || !c) {
            alert("Preencha todos os campos!");
            return;
        }

        const delta = (b * b) - 4 * a * c;
        const x1 = (-b + Math.sqrt(delta)) / (2 * a);
        const x2 = (-b - Math.sqrt(delta)) / (2 * a);

        document.getElementById("delta").innerHTML = delta.toFixed(2);
        document.getElementById("x1").innerHTML = x1.toFixed(2);
        document.getElementById("x2").innerHTML = x2.toFixed(2);

        document.getElementById("resultx").classList.remove("hide");
    }
};
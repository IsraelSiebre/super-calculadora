const InterestModule = {
    load() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <div id="info-container">
                <form>
                    <input class="input-j" type="number" id="capital" placeholder="Capital">
                    <div class="containers">
                        <input class="input-j" type="number" id="tempo" placeholder="Tempo">
                        <select class="selectj" id="stempo">
                            <option value="meses">Meses</option>
                            <option value="anos">Anos</option>
                        </select>
                    </div>
                    <div class="containers">
                        <input class="input-j" type="number" id="taxa" placeholder="Taxa">
                        <select class="selectj" id="staxa">
                            <option value="am">% Mês</option>
                            <option value="aa">% Ano</option>
                        </select>
                    </div>
                </form>
            </div>
            <div id="button-container">
                <button id="btlimpar" onclick="InterestModule.clear()">Limpar</button>
                <button id="btcalcular" onclick="InterestModule.calculate()">Calcular</button>   
                <select id="sbutton">
                    <option value="jc">Juros Compostos</option>
                    <option value="js">Juros Simples</option>
                </select>
            </div>
            <div id="container2" class="hide">
                <div class="container-result" id="div-juros"><span>Juros: <br><span id="j"></span></span></div>
                <div class="container-result" id="div-total"><span>Total: <br><span id="m"></span></span></div>
            </div>
        `;
    },
    
    clear() {
        document.querySelector('#capital').value = '';
        document.querySelector('#tempo').value = '';
        document.querySelector('#taxa').value = '';
        document.querySelector('#container2').classList.add('hide');
    },
    
    calculate() {
        const capital = Number(document.querySelector('#capital').value);
        const tempo = Number(document.querySelector('#tempo').value);
        const taxa = Number(document.querySelector('#taxa').value);

        if (!capital || !tempo || !taxa) {
            alert("Preencha todos os campos corretamente!");
            return;
        }

        let tempof = tempo;
        let taxaf = taxa;
        
        if (document.querySelector('#stempo').value === 'anos') {
            tempof = tempo * 12;
        }

        if (document.querySelector('#staxa').value === 'aa') {
            taxaf = taxa / 12;
        }

        let juros, montante;
        
        if (document.querySelector('#sbutton').value === 'jc') {
            montante = capital * Math.pow(1 + (taxaf / 100), tempof);
            juros = montante - capital;
        } else {
            juros = capital * (taxaf / 100) * tempof;
            montante = parseFloat(capital) + (capital * (taxaf / 100) * tempof);
        }

        document.getElementById('j').innerHTML = `R$ ${juros.toFixed(2)}`;
        document.getElementById('m').innerHTML = `R$ ${montante.toFixed(2)}`;
        document.querySelector('#container2').classList.remove('hide');
    }
};
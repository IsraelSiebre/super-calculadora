const ConverterModule = {
    
    // ===== FUNÇÃO PRINCIPAL DE CARREGAMENTO =====
    
    load() {
        const container = document.getElementById('container-calc');
        container.innerHTML = `
            <select id="select-type" onchange="ConverterModule.selectConverter()">
                <option value="area">Area</option>
                <option value="comp">Comprimento</option>
                <option value="massa">Massa</option>
                <option value="temperatura">Temperatura</option>
                <option value="tempo">Tempo</option>
                <option value="vel">Velocidade</option>
                <option value="volu">Volume</option>
            </select>
            <div id="containerri-conversor">
                ${this.getAreaHTML()}
            </div>
        `;
    },
    
    // ===== ÁREA =====
    
    getAreaHTML() {
        return `
            <div id="input-containerc">
                <input type="number" id="input-unid" onchange="ConverterModule.calculateArea()">
                <select id="unidselect" onchange="ConverterModule.selectArea()">
                    <option value="quilometro-quadrado">Quilômetro Quadrado</option>
                    <option value="metro-quadrado">Metro Quadrado</option>
                    <option value="milha-quadrada">Milha Quadrada</option>
                    <option value="jarda-quadrada">Jarda Quadrada</option>
                    <option value="pe-quadrado">Pé Quadrado</option>
                    <option value="polegada-quadrada">Polegada Quadrada</option>
                    <option value="hectare">Hectare</option>
                    <option value="centimetroquadrado">Centímetro Quadrado</option>
                </select>
            </div>
            <div id="container-resultc">
                <div class="container-resultc"><span id="title-result1">Metro Quadrado: <br><span id="result1">0</span></span></div>
                <div class="container-resultc"><span id="title-result2">Milha Quadrada: <br><span id="result2">0</span></span></div>
                <div class="container-resultc"><span id="title-result3">Jarda Quadrada: <br><span id="result3">0</span></span></div>
                <div class="container-resultc"><span id="title-result4">Pé Quadrado: <br><span id="result4">0</span></span></div>
                <div class="container-resultc"><span id="title-result5">Polegada Quadrada: <br><span id="result5">0</span></span></div>
                <div class="container-resultc"><span id="title-result6">Hectare: <br><span id="result6">0</span></span></div>
                <div class="container-resultc"><span id="title-result7">Centímetro Quadrado: <br><span id="result7">0</span></span></div>
            </div>
        `;
    },
    
    selectConverter() {
        const selecttype = document.getElementById("select-type");
        const container = document.getElementById("containerri-conversor");
        
        switch(selecttype.value) {
            case "area":
                container.innerHTML = this.getAreaHTML();
                break;
            case "comp":
                container.innerHTML = this.getLengthHTML();
                break;
            case "massa":
                container.innerHTML = this.getMassHTML();
                break;
            case "temperatura":
                container.innerHTML = this.getTemperatureHTML();
                break;
            case "tempo":
                container.innerHTML = this.getTimeHTML();
                break;
            case "vel":
                container.innerHTML = this.getVelocityHTML();
                break;
            case "volu":
                container.innerHTML = this.getVolumeHTML();
                break;
        }
    },
    
    // ===== FUNÇÕES DE ÁREA =====
    
    selectArea() {
        const selectunid = document.getElementById("unidselect");
        
        if (selectunid.value === "quilometro-quadrado") {
            this.updateAreaTitles(
                "Metro Quadrado", "Milha Quadrada", "Jarda Quadrada", "Pé Quadrado", 
                "Polegada Quadrada", "Hectare", "Centímetro Quadrado"
            );
        } else if (selectunid.value === "metro-quadrado") {
            this.updateAreaTitles(
                "Quilômetro Quadrado", "Milha Quadrada", "Jarda Quadrada", "Pé Quadrado", 
                "Polegada Quadrada", "Hectare", "Centímetro Quadrado"
            );
        } else if (selectunid.value === "milha-quadrada") {
            this.updateAreaTitles(
                "Quilômetro Quadrado", "Metro Quadrado", "Jarda Quadrada", "Pé Quadrado", 
                "Polegada Quadrada", "Hectare", "Centímetro Quadrado"
            );
        } else if (selectunid.value === "jarda-quadrada") {
            this.updateAreaTitles(
                "Quilômetro Quadrado", "Metro Quadrado", "Milha Quadrada", "Pé Quadrado", 
                "Polegada Quadrada", "Hectare", "Centímetro Quadrado"
            );
        } else if (selectunid.value === "pe-quadrado") {
            this.updateAreaTitles(
                "Quilômetro Quadrado", "Metro Quadrado", "Milha Quadrada", "Jarda Quadrada", 
                "Polegada Quadrada", "Hectare", "Centímetro Quadrado"
            );
        } else if (selectunid.value === "polegada-quadrada") {
            this.updateAreaTitles(
                "Quilômetro Quadrado", "Metro Quadrado", "Milha Quadrada", "Jarda Quadrada", 
                "Pé Quadrado", "Hectare", "Centímetro Quadrado"
            );
        } else if (selectunid.value === "hectare") {
            this.updateAreaTitles(
                "Quilômetro Quadrado", "Metro Quadrado", "Milha Quadrada", "Jarda Quadrada", 
                "Pé Quadrado", "Polegada Quadrada", "Centímetro Quadrado"
            );
        } else if (selectunid.value === "centimetroquadrado") {
            this.updateAreaTitles(
                "Quilômetro Quadrado", "Metro Quadrado", "Milha Quadrada", "Jarda Quadrada", 
                "Pé Quadrado", "Polegada Quadrada", "Hectare"
            );
        }
        
        this.calculateArea();
    },
    
    updateAreaTitles(t1, t2, t3, t4, t5, t6, t7) {
        document.getElementById("title-result1").innerHTML = `${t1}: <br><span id="result1">0</span>`;
        document.getElementById("title-result2").innerHTML = `${t2}: <br><span id="result2">0</span>`;
        document.getElementById("title-result3").innerHTML = `${t3}: <br><span id="result3">0</span>`;
        document.getElementById("title-result4").innerHTML = `${t4}: <br><span id="result4">0</span>`;
        document.getElementById("title-result5").innerHTML = `${t5}: <br><span id="result5">0</span>`;
        document.getElementById("title-result6").innerHTML = `${t6}: <br><span id="result6">0</span>`;
        document.getElementById("title-result7").innerHTML = `${t7}: <br><span id="result7">0</span>`;
    },
    
    calculateArea() {
        const selectunid = document.getElementById("unidselect");
        const input = Number(document.getElementById("input-unid").value);
        
        if (!input && input !== 0) return;
        
        let result1, result2, result3, result4, result5, result6, result7;
        
        if (selectunid.value === "quilometro-quadrado") {
            result1 = input * 1000000;
            result2 = input / 2.59;
            result3 = input * 1196000;
            result4 = input * 10760000;
            result5 = input * 1550000000;
            result6 = input * 100;
            result7 = input * 10000000000;
        } else if (selectunid.value === "metro-quadrado") {
            result1 = input / 1000000;
            result2 = input / 2590000;
            result3 = input * 1.196;
            result4 = input * 10.764;
            result5 = input * 1550;
            result6 = input / 10000;
            result7 = input * 10000;
        } else if (selectunid.value === "milha-quadrada") {
            result1 = input * 2.59;
            result2 = input * 2590000;
            result3 = input * 3098000;
            result4 = input * 27880000;
            result5 = input * 4014000000;
            result6 = input * 259;
            result7 = input * 25900000000;
        } else if (selectunid.value === "jarda-quadrada") {
            result1 = input / 1196000;
            result2 = input / 1.196;
            result3 = input / 3098000;
            result4 = input * 9;
            result5 = input * 1296;
            result6 = input / 11960;
            result7 = input * 8361;
        } else if (selectunid.value === "pe-quadrado") {
            result1 = input / 10760000;
            result2 = input / 10.764;
            result3 = input / 27880000;
            result4 = input / 9;
            result5 = input * 144;
            result6 = input / 107600;
            result7 = input * 929;
        } else if (selectunid.value === "polegada-quadrada") {
            result1 = input / 1550000000;
            result2 = input / 1550;
            result3 = input / 4014000000;
            result4 = input / 1296;
            result5 = input / 144;
            result6 = input / 15500000;
            result7 = input * 6.452;
        } else if (selectunid.value === "hectare") {
            result1 = input / 100;
            result2 = input * 10000;
            result3 = input / 259;
            result4 = input * 11960;
            result5 = input * 107600;
            result6 = input * 15500000;
            result7 = input * 100000000;
        } else if (selectunid.value === "centimetroquadrado") {
            result1 = input / 10000000000;
            result2 = input / 10000;
            result3 = input / 25900000000;
            result4 = input / 8361;
            result5 = input / 929;
            result6 = input / 6.452;
            result7 = input / 100000000;
        }
        
        this.updateResults([result1, result2, result3, result4, result5, result6, result7]);
    },
    
    // ===== COMPRIMENTO =====
    
    getLengthHTML() {
        return `
            <div id="input-containerc">
                <input type="number" id="input-unid" onchange="ConverterModule.calculateLength()">
                <select id="unidselect" onchange="ConverterModule.selectLength()">
                    <option value="quilometro">Quilômetro</option>
                    <option value="metro">Metro</option>
                    <option value="centimetro">Centímetro</option>
                    <option value="milimetro">Milímetro</option>
                    <option value="micrometro">Micrômetro</option>
                    <option value="nanometro">Nanômetro</option>
                    <option value="milha">Milha</option>
                    <option value="quintal">Quintal</option>
                    <option value="pe">Pé</option>
                    <option value="polegada">Polegada</option>
                    <option value="milha-nautica">Milha Náutica</option>
                </select>
            </div>
            <div id="container-resultc">
                <div class="container-resultc"><span id="title-result1">Metro: <br><span id="result1">0</span></span></div>
                <div class="container-resultc"><span id="title-result2">Centímetro: <br><span id="result2">0</span></span></div>
                <div class="container-resultc"><span id="title-result3">Milímetro: <br><span id="result3">0</span></span></div>
                <div class="container-resultc"><span id="title-result4">Micrômetro: <br><span id="result4">0</span></span></div>
                <div class="container-resultc"><span id="title-result5">Nanômetro: <br><span id="result5">0</span></span></div>
                <div class="container-resultc"><span id="title-result6">Milha: <br><span id="result6">0</span></span></div>
                <div class="container-resultc"><span id="title-result7">Quintal: <br><span id="result7">0</span></span></div>
                <div class="container-resultc"><span id="title-result8">Pé: <br><span id="result8">0</span></span></div>
                <div class="container-resultc"><span id="title-result9">Polegada: <br><span id="result9">0</span></span></div>
                <div class="container-resultc"><span id="title-result10">Milha Náutica: <br><span id="result10">0</span></span></div>
            </div>
        `;
    },
    
    selectLength() {
        const selectunid = document.getElementById("unidselect");
        const titles = {
            "quilometro": ["Metro", "Centímetro", "Milímetro", "Micrômetro", "Nanômetro", "Milha", "Quintal", "Pé", "Polegada", "Milha Náutica"],
            "metro": ["Quilômetro", "Centímetro", "Milímetro", "Micrômetro", "Nanômetro", "Milha", "Quintal", "Pé", "Polegada", "Milha Náutica"],
            "centimetro": ["Quilômetro", "Metro", "Milímetro", "Micrômetro", "Nanômetro", "Milha", "Quintal", "Pé", "Polegada", "Milha Náutica"],
            "milimetro": ["Quilômetro", "Metro", "Centímetro", "Micrômetro", "Nanômetro", "Milha", "Quintal", "Pé", "Polegada", "Milha Náutica"],
            "micrometro": ["Quilômetro", "Metro", "Centímetro", "Milímetro", "Nanômetro", "Milha", "Quintal", "Pé", "Polegada", "Milha Náutica"],
            "nanometro": ["Quilômetro", "Metro", "Centímetro", "Milímetro", "Micrômetro", "Milha", "Quintal", "Pé", "Polegada", "Milha Náutica"],
            "milha": ["Quilômetro", "Metro", "Centímetro", "Milímetro", "Micrômetro", "Nanômetro", "Quintal", "Pé", "Polegada", "Milha Náutica"],
            "quintal": ["Quilômetro", "Metro", "Centímetro", "Milímetro", "Micrômetro", "Nanômetro", "Milha", "Pé", "Polegada", "Milha Náutica"],
            "pe": ["Quilômetro", "Metro", "Centímetro", "Milímetro", "Micrômetro", "Nanômetro", "Milha", "Quintal", "Polegada", "Milha Náutica"],
            "polegada": ["Quilômetro", "Metro", "Centímetro", "Milímetro", "Micrômetro", "Nanômetro", "Milha", "Quintal", "Pé", "Milha Náutica"],
            "milha-nautica": ["Quilômetro", "Metro", "Centímetro", "Milímetro", "Micrômetro", "Nanômetro", "Milha", "Quintal", "Pé", "Polegada"]
        };
        
        if (titles[selectunid.value]) {
            for (let i = 0; i < 10; i++) {
                document.getElementById(`title-result${i+1}`).innerHTML = 
                    `${titles[selectunid.value][i]}: <br><span id="result${i+1}">0</span>`;
            }
        }
        
        this.calculateLength();
    },
    
    calculateLength() {
        const selectunid = document.getElementById("unidselect");
        const input = Number(document.getElementById("input-unid").value);
        
        if (!input && input !== 0) return;
        
        let results = new Array(10).fill(0);
        
        if (selectunid.value === "quilometro") {
            results = [
                input * 1000,
                input * 100000,
                input * 1000000,
                input * 1000000000,
                input * 1000000000000,
                input / 1.609,
                input * 1094,
                input * 3281,
                input * 39370,
                input / 1.852
            ];
        } else if (selectunid.value === "metro") {
            results = [
                input / 1000,
                input * 100,
                input * 1000,
                input * 1000000,
                input * 1000000000,
                input / 1609,
                input * 1.094,
                input * 3.281,
                input * 39.37,
                input / 1852
            ];
        } else if (selectunid.value === "centimetro") {
            results = [
                input / 100000,
                input / 100,
                input * 10,
                input * 10000,
                input * 10000000,
                input / 160900,
                input / 91.44,
                input / 30.48,
                input / 2.54,
                input / 185200
            ];
        } else if (selectunid.value === "milimetro") {
            results = [
                input / 1000000,
                input / 1000,
                input / 10,
                input * 1000,
                input * 1000000,
                input / 1609000,
                input / 914.4,
                input / 304.8,
                input / 25.4,
                input / 1852000
            ];
        } else if (selectunid.value === "micrometro") {
            results = [
                input / 1000000000,
                input / 1000000,
                input / 10000,
                input / 1000,
                input * 1000,
                input / 1609000000,
                input / 914400,
                input / 304800,
                input / 25400,
                input / 1852000000
            ];
        } else if (selectunid.value === "nanometro") {
            results = [
                input / 1000000000000,
                input / 1000000000,
                input / 10000000,
                input / 1000000,
                input / 1000,
                input / 1609000000000,
                input / 914400000,
                input / 304800000,
                input / 25400000,
                input / 1852000000000
            ];
        } else if (selectunid.value === "milha") {
            results = [
                input * 1.609,
                input * 1609,
                input * 160900,
                input * 1609000,
                input * 1609000000,
                input * 1609000000000,
                input * 1760,
                input * 5280,
                input * 63360,
                input / 1.151
            ];
        } else if (selectunid.value === "quintal") {
            results = [
                input / 1094,
                input / 1.094,
                input * 91.44,
                input * 914.4,
                input * 914400,
                input * 914400000,
                input / 1760,
                input * 3,
                input * 36,
                input / 2025
            ];
        } else if (selectunid.value === "pe") {
            results = [
                input / 3281,
                input / 3.281,
                input * 30.48,
                input * 304.8,
                input * 304800,
                input * 304800000,
                input / 5280,
                input / 3,
                input * 12,
                input / 6076
            ];
        } else if (selectunid.value === "polegada") {
            results = [
                input / 39370,
                input / 39.37,
                input * 2.54,
                input * 25.4,
                input * 25400,
                input * 25400000,
                input / 63360,
                input / 36,
                input / 12,
                input / 72910
            ];
        } else if (selectunid.value === "milha-nautica") {
            results = [
                input * 1.852,
                input * 1852,
                input * 185200,
                input * 1852000,
                input * 1852000000,
                input * 1852000000000,
                input * 1.151,
                input * 2025,
                input * 6076,
                input * 72910
            ];
        }
        
        this.updateResults(results);
    },
    
    // ===== MASSA =====
    
    getMassHTML() {
        return `
            <div id="input-containerc">
                <input type="number" id="input-unid" onchange="ConverterModule.calculateMass()">
                <select id="unidselect" onchange="ConverterModule.selectMass()">
                    <option value="tonelada">Tonelada</option>
                    <option value="quilograma">Quilograma</option>
                    <option value="grama">Grama</option>
                    <option value="miligrama">Miligrama</option>
                    <option value="micrograma">Micrograma</option>
                    <option value="tonelada-imperial">Tonelada Imperial</option>
                    <option value="tonelada-americana">Tonelada Americana</option>
                    <option value="pedra">Pedra</option>
                    <option value="libra">Libra</option>
                    <option value="onca">Onça</option>
                </select>
            </div>
            <div id="container-resultc">
                <div class="container-resultc"><span id="title-result1">Quilograma: <br><span id="result1">0</span></span></div>
                <div class="container-resultc"><span id="title-result2">Grama: <br><span id="result2">0</span></span></div>
                <div class="container-resultc"><span id="title-result3">Miligrama: <br><span id="result3">0</span></span></div>
                <div class="container-resultc"><span id="title-result4">Micrograma: <br><span id="result4">0</span></span></div>
                <div class="container-resultc"><span id="title-result5">Tonelada Imperial: <br><span id="result5">0</span></span></div>
                <div class="container-resultc"><span id="title-result6">Tonelada Americana: <br><span id="result6">0</span></span></div>
                <div class="container-resultc"><span id="title-result7">Pedra: <br><span id="result7">0</span></span></div>
                <div class="container-resultc"><span id="title-result8">Libra: <br><span id="result8">0</span></span></div>
                <div class="container-resultc"><span id="title-result9">Onça: <br><span id="result9">0</span></span></div>
            </div>
        `;
    },
    
    selectMass() {
        const selectunid = document.getElementById("unidselect");
        const titles = {
            "tonelada": ["Quilograma", "Grama", "Miligrama", "Micrograma", "Tonelada Imperial", "Tonelada Americana", "Pedra", "Libra", "Onça"],
            "quilograma": ["Tonelada", "Grama", "Miligrama", "Micrograma", "Tonelada Imperial", "Tonelada Americana", "Pedra", "Libra", "Onça"],
            "grama": ["Tonelada", "Quilograma", "Miligrama", "Micrograma", "Tonelada Imperial", "Tonelada Americana", "Pedra", "Libra", "Onça"],
            "miligrama": ["Tonelada", "Quilograma", "Grama", "Micrograma", "Tonelada Imperial", "Tonelada Americana", "Pedra", "Libra", "Onça"],
            "micrograma": ["Tonelada", "Quilograma", "Grama", "Miligrama", "Tonelada Imperial", "Tonelada Americana", "Pedra", "Libra", "Onça"],
            "tonelada-imperial": ["Tonelada", "Quilograma", "Grama", "Miligrama", "Micrograma", "Tonelada Americana", "Pedra", "Libra", "Onça"],
            "tonelada-americana": ["Tonelada", "Quilograma", "Grama", "Miligrama", "Micrograma", "Tonelada Imperial", "Pedra", "Libra", "Onça"],
            "pedra": ["Tonelada", "Quilograma", "Grama", "Miligrama", "Micrograma", "Tonelada Imperial", "Tonelada Americana", "Libra", "Onça"],
            "libra": ["Tonelada", "Quilograma", "Grama", "Miligrama", "Micrograma", "Tonelada Imperial", "Tonelada Americana", "Pedra", "Onça"],
            "onca": ["Tonelada", "Quilograma", "Grama", "Miligrama", "Micrograma", "Tonelada Imperial", "Tonelada Americana", "Pedra", "Libra"]
        };
        
        if (titles[selectunid.value]) {
            for (let i = 0; i < 9; i++) {
                document.getElementById(`title-result${i+1}`).innerHTML = 
                    `${titles[selectunid.value][i]}: <br><span id="result${i+1}">0</span>`;
            }
        }
        
        this.calculateMass();
    },
    
    calculateMass() {
        const selectunid = document.getElementById("unidselect");
        const input = Number(document.getElementById("input-unid").value);
        
        if (!input && input !== 0) return;
        
        let results = new Array(9).fill(0);
        
        if (selectunid.value === "tonelada") {
            results = [
                input * 1000,
                input * 1000000,
                input * 1000000000,
                input * 1000000000000,
                input / 1.016,
                input * 1.102,
                input * 157.5,
                input * 2205,
                input * 35270
            ];
        } else if (selectunid.value === "quilograma") {
            results = [
                input / 1000,
                input * 1000,
                input * 1000000,
                input * 1000000000,
                input / 1016,
                input / 907.2,
                input / 6.35,
                input * 2.205,
                input * 35.274
            ];
        } else if (selectunid.value === "grama") {
            results = [
                input / 1000000,
                input / 1000,
                input * 1000,
                input * 1000000,
                input / 1016000,
                input / 907200,
                input / 6350,
                input / 453.6,
                input / 28.35
            ];
        } else if (selectunid.value === "miligrama") {
            results = [
                input / 1000000000,
                input / 1000000,
                input / 1000,
                input * 1000,
                input / 1016000000,
                input / 907200000,
                input / 6350000,
                input / 453600,
                input / 28350
            ];
        } else if (selectunid.value === "micrograma") {
            results = [
                input / 1000000000000,
                input / 1000000000,
                input / 1000000,
                input / 1000,
                input / 1016000000000,
                input / 907200000000,
                input / 6350000000,
                input / 453600000,
                input / 28350000
            ];
        } else if (selectunid.value === "tonelada-imperial") {
            results = [
                input * 1.016,
                input * 1016,
                input * 1016000,
                input * 1016000000,
                input * 1016000000000,
                input * 1.12,
                input * 160,
                input * 2240,
                input * 35840
            ];
        } else if (selectunid.value === "tonelada-americana") {
            results = [
                input / 1.102,
                input * 907.2,
                input * 907200,
                input * 907200000,
                input * 907200000000,
                input / 1.12,
                input * 142.9,
                input * 2000,
                input * 32000
            ];
        } else if (selectunid.value === "pedra") {
            results = [
                input / 157.5,
                input * 6.35,
                input * 6350,
                input * 6350000,
                input * 6350000000,
                input / 160,
                input / 142.9,
                input * 14,
                input * 224
            ];
        } else if (selectunid.value === "libra") {
            results = [
                input / 2205,
                input / 2.205,
                input * 453.6,
                input * 453600,
                input * 453600000,
                input / 2240,
                input / 2000,
                input / 14,
                input * 16
            ];
        } else if (selectunid.value === "onca") {
            results = [
                input / 35270,
                input / 35.274,
                input * 28.35,
                input * 28350,
                input * 28350000,
                input / 35840,
                input / 32000,
                input / 224,
                input / 16
            ];
        }
        
        this.updateResults(results);
    },
    
    // ===== TEMPERATURA =====
    
    getTemperatureHTML() {
        return `
            <div id="input-containerc">
                <input type="number" id="input-unid" onchange="ConverterModule.calculateTemperature()">
                <select id="unidselect" onchange="ConverterModule.selectTemperature()">
                    <option value="celsius">Celsius</option>
                    <option value="fah">Fahrenheit</option>
                    <option value="kelvin">Kelvin</option>
                </select>
            </div>
            <div id="container-resultc">
                <div class="container-resultc"><span id="title-result1">Fahrenheit: <br><span id="result1">0</span></span></div>
                <div class="container-resultc"><span id="title-result2">Kelvin: <br><span id="result2">0</span></span></div>
            </div>
        `;
    },
    
    selectTemperature() {
        const selectunid = document.getElementById("unidselect");
        
        if (selectunid.value === "celsius") {
            document.getElementById("title-result1").innerHTML = `Fahrenheit: <br><span id="result1">0</span>`;
            document.getElementById("title-result2").innerHTML = `Kelvin: <br><span id="result2">0</span>`;
        } else if (selectunid.value === "fah") {
            document.getElementById("title-result1").innerHTML = `Celsius: <br><span id="result1">0</span>`;
            document.getElementById("title-result2").innerHTML = `Kelvin: <br><span id="result2">0</span>`;
        } else if (selectunid.value === "kelvin") {
            document.getElementById("title-result1").innerHTML = `Celsius: <br><span id="result1">0</span>`;
            document.getElementById("title-result2").innerHTML = `Fahrenheit: <br><span id="result2">0</span>`;
        }
        
        this.calculateTemperature();
    },
    
    calculateTemperature() {
        const selectunid = document.getElementById("unidselect");
        const input = Number(document.getElementById("input-unid").value);
        
        if (!input && input !== 0) return;
        
        let result1, result2;
        
        if (selectunid.value === "celsius") {
            result1 = (input * (9 / 5)) + 32;
            result2 = input + 273.15;
        } else if (selectunid.value === "fah") {
            result1 = (input - 32) * (5 / 9);
            result2 = (input - 32) * (5 / 9) + 273.15;
        } else if (selectunid.value === "kelvin") {
            result1 = input - 273.15;
            result2 = (input - 273.15) * (9 / 5) + 32;
        }
        
        this.updateResults([result1.toFixed(2), result2.toFixed(2)]);
    },
    
    // ===== TEMPO =====
    
    getTimeHTML() {
        return `
            <div id="input-containerc">
                <input type="number" id="input-unid" onchange="ConverterModule.calculateTime()">
                <select id="unidselect" onchange="ConverterModule.selectTime()">
                    <option value="nanossegundo">Nanossegundo</option>
                    <option value="microssegundo">Microssegundo</option>
                    <option value="milissegundo">Milissegundo</option>
                    <option value="segundo">Segundo</option>
                    <option value="minuto">Minuto</option>
                    <option value="hora">Hora</option>
                    <option value="dia">Dia</option>
                    <option value="semana">Semana</option>
                    <option value="mes">Mês</option>
                    <option value="ano">Ano Civil</option>
                    <option value="decada">Década</option>
                    <option value="seculo">Século</option>
                </select>
            </div>
            <div id="container-resultc">
                <div class="container-resultc"><span id="title-result1">Microssegundo: <br><span id="result1">0</span></span></div>
                <div class="container-resultc"><span id="title-result2">Milissegundo: <br><span id="result2">0</span></span></div>
                <div class="container-resultc"><span id="title-result3">Segundo: <br><span id="result3">0</span></span></div>
                <div class="container-resultc"><span id="title-result4">Minuto: <br><span id="result4">0</span></span></div>
                <div class="container-resultc"><span id="title-result5">Hora: <br><span id="result5">0</span></span></div>
                <div class="container-resultc"><span id="title-result6">Dia: <br><span id="result6">0</span></span></div>
                <div class="container-resultc"><span id="title-result7">Semana: <br><span id="result7">0</span></span></div>
                <div class="container-resultc"><span id="title-result8">Mês: <br><span id="result8">0</span></span></div>
                <div class="container-resultc"><span id="title-result9">Ano Civil: <br><span id="result9">0</span></span></div>
                <div class="container-resultc"><span id="title-result10">Década: <br><span id="result10">0</span></span></div>
                <div class="container-resultc"><span id="title-result11">Século: <br><span id="result11">0</span></span></div>
            </div>
        `;
    },
    
    selectTime() {
        const selectunid = document.getElementById("unidselect");
        const units = [
            "Nanossegundo", "Microssegundo", "Milissegundo", "Segundo", "Minuto", 
            "Hora", "Dia", "Semana", "Mês", "Ano Civil", "Década", "Século"
        ];
        
        // Remover a unidade selecionada da lista de resultados
        const resultUnits = units.filter(unit => 
            !unit.toLowerCase().includes(selectunid.value.replace("-", "").substring(0, 5))
        );
        
        for (let i = 0; i < 11; i++) {
            document.getElementById(`title-result${i+1}`).innerHTML = 
                `${resultUnits[i]}: <br><span id="result${i+1}">0</span>`;
        }
        
        this.calculateTime();
    },
    
    calculateTime() {
        const selectunid = document.getElementById("unidselect");
        const input = Number(document.getElementById("input-unid").value);
        
        if (!input && input !== 0) return;
        
        let results = new Array(11).fill(0);
        
        if (selectunid.value === "nanossegundo") {
            results = [
                input / 1000,
                input / 1000000,
                input / 1000000000,
                input / 60000000000,
                input / 3600000000000,
                input / 86400000000000,
                input / 604800000000000,
                input / 2628000000000000,
                input / 31540000000000000,
                input / 315400000000000000,
                input / 3154000000000000000
            ];
        } else if (selectunid.value === "microssegundo") {
            results = [
                input * 1000,
                input / 1000,
                input / 1000000,
                input / 60000000,
                input / 3600000000,
                input / 86400000000,
                input / 604800000000,
                input / 2628000000000,
                input / 31540000000000,
                input / 315400000000000,
                input / 3154000000000000
            ];
        } else if (selectunid.value === "milissegundo") {
            results = [
                input * 1000000,
                input * 1000,
                input / 1000,
                input / 60000,
                input / 3600000,
                input / 86400000,
                input / 604800000,
                input / 2628000000,
                input / 31540000000,
                input / 315400000000,
                input / 3154000000000
            ];
        } else if (selectunid.value === "segundo") {
            results = [
                input * 1000000000,
                input * 1000000,
                input * 1000,
                input / 60,
                input / 3600,
                input / 86400,
                input / 604800,
                input / 2628000,
                input / 31540000,
                input / 315400000,
                input / 3154000000
            ];
        } else if (selectunid.value === "minuto") {
            results = [
                input * 60000000000,
                input * 60000000,
                input * 60000,
                input * 60,
                input / 60,
                input / 1440,
                input / 10080,
                input / 43800,
                input / 525600,
                input / 5256000,
                input / 52560000
            ];
        } else if (selectunid.value === "hora") {
            results = [
                input * 3600000000000,
                input * 3600000000,
                input * 3600000,
                input * 3600,
                input * 60,
                input / 25,
                input / 168,
                input / 730,
                input / 8760,
                input / 87600,
                input / 876000
            ];
        } else if (selectunid.value === "dia") {
            results = [
                input * 86400000000000,
                input * 86400000000,
                input * 86400000,
                input * 86400,
                input * 1440,
                input * 24,
                input / 7,
                input / 30.417,
                input / 365,
                input / 3650,
                input / 36500
            ];
        } else if (selectunid.value === "semana") {
            results = [
                input * 604800000000000,
                input * 604800000000,
                input * 604800000,
                input * 604800,
                input * 10080,
                input * 168,
                input * 7,
                input / 4.345,
                input / 52.143,
                input / 521.4,
                input / 5214
            ];
        } else if (selectunid.value === "mes") {
            results = [
                input * 2628000000000000,
                input * 2628000000000,
                input * 2628000000,
                input * 2628000,
                input * 43800,
                input * 730,
                input * 30.417,
                input * 4.345,
                input / 12,
                input / 120,
                input / 1200
            ];
        } else if (selectunid.value === "ano") {
            results = [
                input * 31540000000000000,
                input * 31540000000000,
                input * 31540000000,
                input * 31540000,
                input * 525600,
                input * 8760,
                input * 365,
                input * 52.143,
                input * 12,
                input / 10,
                input / 100
            ];
        } else if (selectunid.value === "decada") {
            results = [
                input * 315400000000000000,
                input * 315400000000000,
                input * 315400000000,
                input * 315400000,
                input * 5256000,
                input * 87600,
                input * 3650,
                input * 521.4,
                input * 120,
                input * 10,
                input / 10
            ];
        } else if (selectunid.value === "seculo") {
            results = [
                input * 3154000000000000000,
                input * 3154000000000000,
                input * 3154000000000,
                input * 3154000000,
                input * 52560000,
                input * 876000,
                input * 36500,
                input * 5214,
                input * 1200,
                input * 100,
                input * 10
            ];
        }
        
        this.updateResults(results);
    },
    
    // ===== VELOCIDADE =====
    
    getVelocityHTML() {
        return `
            <div id="input-containerc">
                <input type="number" id="input-unid" onchange="ConverterModule.calculateVelocity()">
                <select id="unidselect" onchange="ConverterModule.selectVelocity()">
                    <option value="milhaporhora">Milha por Hora</option>
                    <option value="peporsegundo">Pé por Segundo</option>
                    <option value="metroporsegundo">Metro por Segundo</option>
                    <option value="quilometroporhora">Quilômetro por Hora</option>
                    <option value="no">Nó</option>
                </select>
            </div>
            <div id="container-resultc">
                <div class="container-resultc"><span id="title-result1">Pé por Segundo: <br><span id="result1">0</span></span></div>
                <div class="container-resultc"><span id="title-result2">Metro por Segundo: <br><span id="result2">0</span></span></div>
                <div class="container-resultc"><span id="title-result3">Quilômetro por Hora: <br><span id="result3">0</span></span></div>
                <div class="container-resultc"><span id="title-result4">Nó: <br><span id="result4">0</span></span></div>
            </div>
        `;
    },
    
    selectVelocity() {
        const selectunid = document.getElementById("unidselect");
        const units = ["Milha por Hora", "Pé por Segundo", "Metro por Segundo", "Quilômetro por Hora", "Nó"];
        
        // Remover a unidade selecionada
        const resultUnits = units.filter(unit => 
            !unit.toLowerCase().includes(selectunid.value.substring(0, 3))
        );
        
        for (let i = 0; i < 4; i++) {
            document.getElementById(`title-result${i+1}`).innerHTML = 
                `${resultUnits[i]}: <br><span id="result${i+1}">0</span>`;
        }
        
        this.calculateVelocity();
    },
    
    calculateVelocity() {
        const selectunid = document.getElementById("unidselect");
        const input = Number(document.getElementById("input-unid").value);
        
        if (!input && input !== 0) return;
        
        let results = new Array(4).fill(0);
        
        if (selectunid.value === "milhaporhora") {
            results = [
                input * 1.467,
                input / 2.237,
                input * 1.609,
                input / 1.151
            ];
        } else if (selectunid.value === "peporsegundo") {
            results = [
                input / 1.467,
                input / 3.281,
                input * 1.097,
                input / 1.688
            ];
        } else if (selectunid.value === "metroporsegundo") {
            results = [
                input * 2.237,
                input * 3.281,
                input * 3.6,
                input * 1.944
            ];
        } else if (selectunid.value === "quilometroporhora") {
            results = [
                input / 1.609,
                input / 1.097,
                input / 3.6,
                input / 1.852
            ];
        } else if (selectunid.value === "no") {
            results = [
                input * 1.151,
                input * 1.688,
                input / 1.944,
                input * 1.854
            ];
        }
        
        this.updateResults(results);
    },
    
    // ===== VOLUME =====
    
    getVolumeHTML() {
        return `
            <div id="input-containerc">
                <input type="number" id="input-unid" onchange="ConverterModule.calculateVolume()">
                <select id="unidselect" onchange="ConverterModule.selectVolume()">
                    <option value="galaoamericano">Galão Americano</option>
                    <option value="quartoliquidoamericano">Quarto Líquido Americano</option>
                    <option value="pintaamericana">Pinta Americana</option>
                    <option value="copo">Copo</option>
                    <option value="oncaliquidaamericana">Onça Líquida Americana</option>
                    <option value="metrocubico">Metro Cúbico</option>
                    <option value="litro">Litro</option>
                    <option value="mililitro">Mililitro</option>
                    <option value="pecubico">Pé cúbico</option>
                    <option value="polegadacubica">Polegada cúbica</option>
                </select>
            </div>
            <div id="container-resultc">
                <div class="container-resultc"><span id="title-result1">Quarto Líquido Americano: <br><span id="result1">0</span></span></div>
                <div class="container-resultc"><span id="title-result2">Pinta Americana: <br><span id="result2">0</span></span></div>
                <div class="container-resultc"><span id="title-result3">Copo: <br><span id="result3">0</span></span></div>
                <div class="container-resultc"><span id="title-result4">Onça Líquida Americana: <br><span id="result4">0</span></span></div>
                <div class="container-resultc"><span id="title-result5">Metro Cúbico: <br><span id="result5">0</span></span></div>
                <div class="container-resultc"><span id="title-result6">Litro: <br><span id="result6">0</span></span></div>
                <div class="container-resultc"><span id="title-result7">Mililitro: <br><span id="result7">0</span></span></div>
                <div class="container-resultc"><span id="title-result8">Pé cúbico: <br><span id="result8">0</span></span></div>
                <div class="container-resultc"><span id="title-result9">Polegada cúbica: <br><span id="result9">0</span></span></div>
            </div>
        `;
    },
    
    selectVolume() {
        const selectunid = document.getElementById("unidselect");
        const units = [
            "Galão Americano", "Quarto Líquido Americano", "Pinta Americana", "Copo", 
            "Onça Líquida Americana", "Metro Cúbico", "Litro", "Mililitro", 
            "Pé cúbico", "Polegada cúbica"
        ];
        
        // Remover a unidade selecionada
        const resultUnits = units.filter(unit => 
            !unit.toLowerCase().includes(selectunid.value.substring(0, 5))
        );
        
        for (let i = 0; i < 9; i++) {
            document.getElementById(`title-result${i+1}`).innerHTML = 
                `${resultUnits[i]}: <br><span id="result${i+1}">0</span>`;
        }
        
        this.calculateVolume();
    },
    
    calculateVolume() {
        const selectunid = document.getElementById("unidselect");
        const input = Number(document.getElementById("input-unid").value);
        
        if (!input && input !== 0) return;
        
        let results = new Array(9).fill(0);
        
        if (selectunid.value === "galaoamericano") {
            results = [
                input * 4,
                input * 8,
                input * 15.773,
                input * 128,
                input / 264.2,
                input * 3.785,
                input * 3785,
                input / 7.48,
                input * 231
            ];
        } else if (selectunid.value === "quartoliquidoamericano") {
            results = [
                input / 4,
                input * 2,
                input * 3.943,
                input * 32,
                input / 1057,
                input / 1.057,
                input * 946.4,
                input / 29.922,
                input * 57.75
            ];
        } else if (selectunid.value === "pintaamericana") {
            results = [
                input / 8,
                input / 2,
                input * 1.972,
                input * 16,
                input / 2113,
                input / 2.113,
                input * 473.2,
                input / 59.844,
                input * 28.875
            ];
        } else if (selectunid.value === "copo") {
            results = [
                input / 15.772,
                input / 3.943,
                input / 1.972,
                input * 8.115,
                input / 4167,
                input / 4.167,
                input * 240,
                input / 118,
                input * 14.646
            ];
        } else if (selectunid.value === "oncaliquidaamericana") {
            results = [
                input / 128,
                input / 32,
                input / 16,
                input / 8.115,
                input / 33810,
                input / 33.814,
                input * 29.574,
                input / 957.5,
                input * 1.805
            ];
        } else if (selectunid.value === "metrocubico") {
            results = [
                input * 264.2,
                input * 1057,
                input * 2113,
                input * 4167,
                input * 33810,
                input * 1000,
                input * 1000000,
                input * 35.315,
                input * 61020
            ];
        } else if (selectunid.value === "litro") {
            results = [
                input / 3.785,
                input * 1.057,
                input * 2.117,
                input * 4.167,
                input * 33.814,
                input / 1000,
                input * 1000,
                input / 28.317,
                input * 61.024
            ];
        } else if (selectunid.value === "mililitro") {
            results = [
                input / 3785,
                input / 946.4,
                input / 473.2,
                input / 240,
                input / 29.574,
                input / 1000000,
                input / 1000,
                input / 28320,
                input / 16.387
            ];
        } else if (selectunid.value === "pecubico") {
            results = [
                input * 7.48,
                input * 29.922,
                input * 59.844,
                input * 118,
                input * 957.5,
                input / 35.315,
                input * 28.317,
                input * 28320,
                input * 1728
            ];
        } else if (selectunid.value === "polegadacubica") {
            results = [
                input / 231,
                input / 57.75,
                input / 28.875,
                input / 14.646,
                input / 1.805,
                input / 61020,
                input / 61.024,
                input * 16.387,
                input / 1728
            ];
        }
        
        this.updateResults(results);
    },
    
    // ===== FUNÇÃO AUXILIAR PARA ATUALIZAR RESULTADOS =====
    
    updateResults(results) {
        for (let i = 0; i < results.length; i++) {
            const element = document.getElementById(`result${i+1}`);
            if (element) {
                element.innerHTML = results[i] !== undefined ? 
                    (typeof results[i] === 'number' ? results[i].toFixed(6).replace(/\.?0+$/, '') : results[i]) : 
                    "0";
            }
        }
    }
};
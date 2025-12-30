// Configuração de estado global
const AppState = {
    currentModule: 'calculator',
    buttonStates: {
        juros: false,
        bhaskara: false,
        shapes: false,
        medidas: false,
        calculadora: true
    }
};

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', () => {
    // Inicializar calculadora
    CalculatorModule.init();
    
    // Adicionar event listeners aos botões de navegação
    document.getElementById('button-juros').addEventListener('click', () => {
        AppState.currentModule = 'juros';
        InterestModule.load();
        updateButtonColors();
    });
    
    document.getElementById('button-bhaskara').addEventListener('click', () => {
        AppState.currentModule = 'bhaskara';
        BhaskaraModule.load();
        updateButtonColors();
    });
    
    document.getElementById('button-shapes').addEventListener('click', () => {
        AppState.currentModule = 'shapes';
        ShapesModule.load();
        updateButtonColors();
    });
    
    document.getElementById('button-medidas').addEventListener('click', () => {
        AppState.currentModule = 'medidas';
        ConverterModule.load();
        updateButtonColors();
    });
    
    document.getElementById('button-calculadora').addEventListener('click', () => {
        AppState.currentModule = 'calculator';
        CalculatorModule.loadCalculator();
        updateButtonColors();
    });
});

// Atualizar cores dos botões (função original adaptada)
function updateButtonColors() {
    const background_color_dark = "#202020";
    const blue_dark = "#038282";
    const button_calculadora = document.querySelector("#button-calculadora");
    const button_juros = document.querySelector("#button-juros");
    const button_shapes = document.querySelector("#button-shapes");
    const button_bhaskara = document.querySelector("#button-bhaskara");
    const button_medidas = document.querySelector("#button-medidas");

    // Resetar todas as cores
    [button_calculadora, button_juros, button_shapes, button_bhaskara, button_medidas].forEach(btn => {
        btn.style.backgroundColor = background_color_dark;
    });

    // Aplicar cor ativa
    switch(AppState.currentModule) {
        case 'juros':
            button_juros.style.backgroundColor = blue_dark;
            break;
        case 'bhaskara':
            button_bhaskara.style.backgroundColor = blue_dark;
            break;
        case 'shapes':
            button_shapes.style.backgroundColor = blue_dark;
            break;
        case 'medidas':
            button_medidas.style.backgroundColor = blue_dark;
            break;
        case 'calculator':
            button_calculadora.style.backgroundColor = blue_dark;
            break;
    }
}
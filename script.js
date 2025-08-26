const currencySelectOne = document.getElementById("currency-from");
const currencySelectTwo = document.getElementById("currency-to");
const inputCurrency = document.getElementById("currency-value");
const convertButton = document.getElementById("convert-btn");

const currencyValueToConvert = document.querySelector(".currency-value-to-convert");
const currencyValueConverted = document.querySelector(".currency-value-converted");

const currencyNameOne = document.getElementById("currency-name-one");
const currencyNameTwo = document.getElementById("currency-name-two");
const currencyImgOne = document.querySelector(".currency-img-one");
const currencyImgTwo = document.querySelector(".currency-img-two");

// Imagens correspondentes
const currencyImages = {
    BRL: "./assets/brasil 2.png",
    USD: "./assets/estados-unidos (1) 1.png",
    EUR: "./assets/Design sem nome 3.png",
    GBP: "./assets/libra 1.png",
    BTC: "./assets/bitcoin 1.png"
};

// Atualiza os nomes e imagens
function updateCurrencyDisplay() {
    const from = currencySelectOne.value;
    const to = currencySelectTwo.value;

    currencyNameOne.textContent = from;
    currencyImgOne.src = currencyImages[from];

    currencyNameTwo.textContent = to;
    currencyImgTwo.src = currencyImages[to];
}

// Função para buscar cotações atualizadas
async function getExchangeRate(from, to) {
    if(from === to) return 1;
    const url = `https://economia.awesomeapi.com.br/json/last/${from}-${to}`;
    const response = await fetch(url);
    const data = await response.json();
    const key = `${from}${to}`;
    return parseFloat(data[key].bid);
}

// Converte valores
async function convertValues() {
    const from = currencySelectOne.value;
    const to = currencySelectTwo.value;
    const value = parseFloat(inputCurrency.value);

    if(isNaN(value)) return;

    currencyValueToConvert.textContent = value.toLocaleString('pt-BR', {style:'currency', currency: from});

    let rate;
    if(from === "BTC" || to === "BTC"){
        // Se for Bitcoin, converte via BRL intermediário
        const brlValue = from === "BTC" ? value * await getExchangeRate("BTC", "BRL") : value;
        rate = to === "BTC" ? 1 / await getExchangeRate("BTC", "BRL") : await getExchangeRate("BRL", to);
        currencyValueConverted.textContent = (brlValue * rate).toFixed(8) + (to === "BTC" ? " BTC" : "");
    } else {
        rate = await getExchangeRate(from, to);
        currencyValueConverted.textContent = (value * rate).toLocaleString('pt-BR', {style:'currency', currency: to});
    }
}

// Eventos
currencySelectOne.addEventListener("change", () => { updateCurrencyDisplay(); convertValues(); });
currencySelectTwo.addEventListener("change", () => { updateCurrencyDisplay(); convertValues(); });
convertButton.addEventListener("click", convertValues);

// Inicializa display
updateCurrencyDisplay();

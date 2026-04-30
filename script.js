// Fixed currency rates (Base: USD)
const rates = {
    USD: 1,
    INR: 83,
    EUR: 0.92,
    GBP: 0.78,
    JPY: 150,
    AUD: 1.5,
    CAD: 1.35,
    CNY: 7.2,
    CHF: 0.90,
    SGD: 1.34
};

const fromDropdown = document.getElementById("fromCurrency");
const toDropdown = document.getElementById("toCurrency");
const historyList = document.getElementById("history");

// Populate dropdowns
for (let currency in rates) {
    let option1 = new Option(currency, currency);
    let option2 = new Option(currency, currency);
    fromDropdown.add(option1);
    toDropdown.add(option2);
}

// Convert function
function convertCurrency() {
    let amount = document.getElementById("amount").value;
    let from = fromDropdown.value;
    let to = toDropdown.value;

    if (amount === "" || amount <= 0) {
        alert("Enter valid amount");
        return;
    }

    let usdAmount = amount / rates[from];
    let converted = usdAmount * rates[to];

    let resultText = `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
    document.getElementById("result").innerText = resultText;

    saveHistory(resultText);
}

// Save history
function saveHistory(text) {
    let history = JSON.parse(localStorage.getItem("history")) || [];
    history.push(text);
    localStorage.setItem("history", JSON.stringify(history));
    displayHistory();
}

// Display history
function displayHistory() {
    let history = JSON.parse(localStorage.getItem("history")) || [];
    historyList.innerHTML = "";

    history.slice(-5).reverse().forEach(item => {
        let li = document.createElement("li");
        li.innerText = item;
        historyList.appendChild(li);
    });
}

// Load history on start
displayHistory();
const rates = {
    USD: 1, INR: 83, EUR: 0.92, GBP: 0.78,
    JPY: 150, AUD: 1.5, CAD: 1.35,
    CNY: 7.2, CHF: 0.90, SGD: 1.34
};

const fromDropdown = document.getElementById("fromCurrency");
const toDropdown = document.getElementById("toCurrency");
const historyList = document.getElementById("history");

// Load currencies
function loadCurrencies() {
    fromDropdown.innerHTML = "";
    toDropdown.innerHTML = "";

    for (let cur in rates) {
        fromDropdown.add(new Option(cur, cur));
        toDropdown.add(new Option(cur, cur));
    }
}
loadCurrencies();

// Convert
function convertCurrency() {
    let amount = document.getElementById("amount").value;
    let from = fromDropdown.value;
    let to = toDropdown.value;

    if (amount <= 0) return showToast("Enter valid amount");
    if (from === to) return showToast("Choose different currencies");

    let usd = amount / rates[from];
    let result = usd * rates[to];

    let text = `${amount} ${from} = ${result.toFixed(2)} ${to}`;
    document.getElementById("result").innerText = text;

    saveHistory(text);
}

// Multi convert
function multiConvert() {
    let amount = document.getElementById("amount").value;
    let from = fromDropdown.value;

    let output = "";
    ["USD","INR","EUR"].forEach(cur => {
        let val = (amount / rates[from]) * rates[cur];
        output += `<p>${cur}: ${val.toFixed(2)}</p>`;
    });

    document.getElementById("multiResult").innerHTML = output;
}

// Swap
function swapCurrencies() {
    let temp = fromDropdown.value;
    fromDropdown.value = toDropdown.value;
    toDropdown.value = temp;
}

// Toast
function showToast(msg) {
    let t = document.getElementById("toast");
    t.innerText = msg;
    t.style.display = "block";
    setTimeout(() => t.style.display = "none", 2000);
}

// Favorites
function saveFavorite() {
    let favs = JSON.parse(localStorage.getItem("favs")) || [];
    let pair = `${fromDropdown.value} → ${toDropdown.value}`;
    favs.push(pair);
    localStorage.setItem("favs", JSON.stringify(favs));
    displayFavorites();
    showToast("Added to favorites");
}

function displayFavorites() {
    let favs = JSON.parse(localStorage.getItem("favs")) || [];
    let ul = document.getElementById("favorites");
    ul.innerHTML = "";

    favs.forEach(f => {
        let li = document.createElement("li");
        li.innerText = f;
        ul.appendChild(li);
    });
}
displayFavorites();

// History
function saveHistory(text) {
    let h = JSON.parse(localStorage.getItem("history")) || [];
    let time = new Date().toLocaleString();
    h.push(`${text} (${time})`);
    localStorage.setItem("history", JSON.stringify(h));
    displayHistory();
}

function displayHistory() {
    let h = JSON.parse(localStorage.getItem("history")) || [];
    historyList.innerHTML = "";

    h.slice(-5).reverse().forEach(i => {
        let li = document.createElement("li");
        li.innerText = i;
        historyList.appendChild(li);
    });
}
displayHistory();

function clearHistory() {
    localStorage.removeItem("history");
    displayHistory();
}

// Sort
function sortHistory() {
    let h = JSON.parse(localStorage.getItem("history")) || [];
    h.reverse();
    localStorage.setItem("history", JSON.stringify(h));
    displayHistory();
    showToast("History sorted");
}

// Export
function exportHistory() {
    let h = JSON.parse(localStorage.getItem("history")) || [];
    let blob = new Blob([h.join("\n")], {type:"text/plain"});
    let a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "history.txt";
    a.click();
}

// File upload
function loadRates() {
    let file = document.getElementById("fileInput").files[0];
    if (!file) return showToast("Select file");

    let reader = new FileReader();
    reader.onload = e => {
        try {
            let newRates = JSON.parse(e.target.result);
            Object.assign(rates, newRates);
            loadCurrencies();
            showToast("Rates updated");
        } catch {
            showToast("Invalid file");
        }
    };
    reader.readAsText(file);
}
const country_list = {
  USD: "us",
  INR: "in",
  EUR: "eu",
  GBP: "gb",
  JPY: "jp",
  AUD: "au",
  CAD: "ca",
  CNY: "cn",
  AED: "ae"
};

const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const fromFlag = document.getElementById("from-flag");
const toFlag = document.getElementById("to-flag");
const amountInput = document.getElementById("amount");
const result = document.getElementById("result");
const swapBtn = document.getElementById("swap");

// Populate dropdowns
Object.keys(country_list).forEach(code => {
  let option1 = new Option(code, code);
  let option2 = new Option(code, code);
  fromCurrency.appendChild(option1);
  toCurrency.appendChild(option2);
});

// Set default values
fromCurrency.value = "USD";
toCurrency.value = "INR";

// Flag update
function loadFlag(currency, flagElement) {
  let countryCode = country_list[currency];
  flagElement.src = `https://flagcdn.com/48x36/${countryCode}.png`;
}

// Update flags and result
function updateConverter() {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amount = parseFloat(amountInput.value) || 1;

  loadFlag(from, fromFlag);
  loadFlag(to, toFlag);

  fetch(`https://api.exchangerate.host/convert?from=${from}&to=${to}`)
    .then(res => res.json())
    .then(data => {
      const rate = data.result;
      const converted = (amount * rate).toFixed(2);
      result.innerText = `${amount} ${from} = ${converted} ${to}`;
    })
    .catch(() => {
      result.innerText = "Error fetching exchange rate!";
    });
}

// Event listeners
amountInput.addEventListener("input", updateConverter);
fromCurrency.addEventListener("change", updateConverter);
toCurrency.addEventListener("change", updateConverter);

swapBtn.addEventListener("click", () => {
  [fromCurrency.value, toCurrency.value] = [toCurrency.value, fromCurrency.value];
  updateConverter();
});

// Initial load
updateConverter();

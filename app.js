// const BASE_URL =
//     "https://api.currencyapi.com/v3/latest?apikey=cur_live_Co88J4XzdZoDe038TQW1Z3GKM7dta4dD74YFO7Pu";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const base = document.querySelector(".msg .base");
const final = document.querySelector(".msg .final");


for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = "selected";
            //   console.log(currCode, countryList[currCode])
        } else if (select.name === "to" && currCode === "INR") {
            newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
}

const updateExchangeRate = async () => {
    const amount = document.querySelector(".amount input");
    let amtVal = amount.value;

    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }
    const API_KEY = 'cur_live_Co88J4XzdZoDe038TQW1Z3GKM7dta4dD74YFO7Pu';
    const url = `https://api.currencyapi.com/v3/latest?apikey=${API_KEY}&base_currency=${fromCurr.value}&currencies=${toCurr.value}`;


    const response = await fetch(url);
    const data = await response.json();
    console.log("API response:", data);
    const rate = data.data[toCurr.value].value;
    const finalAmount = amtVal * rate;
    const n = 1
    base.innerText = `${n} ${fromCurr.value} = ${rate.toFixed(2)} ${toCurr.value}`;
    final.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;

};

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load", () => {
    updateExchangeRate();
});
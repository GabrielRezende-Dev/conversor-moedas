const convertButton = document.querySelector(".convert-button")
const currencySelect = document.querySelector(".select2")
const convertedMoneyText = document.querySelector(".cm2")
const convertMoneyText = document.querySelector(".cm1")

function convertValues(){
    const inputValue = document.querySelector(".input1").value
    const realMoney = document.querySelector(".money1")
    const convertedMoney = document.querySelector(".money2")
    const dolarToday = 5.26
    const euroToday = 6.04
    const libraToday = 6.97
    const bitcoinToday = 350677.87
    if(currencySelect.value == "dolar"){
    convertedMoney.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"
    }).format(inputValue / dolarToday)
    }
    if(currencySelect.value == "euro"){
        convertedMoney.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue / euroToday)      
    }
    if(currencySelect.value == "libra"){
        convertedMoney.innerHTML = new Intl.NumberFormat("en-UK", {
            style: "currency",
            currency: "GBP"
        }).format(inputValue/libraToday)
    }
    if(currencySelect.value =="bitcoin"){
        convertedMoney.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BTC"
        }).format(inputValue/bitcoinToday)
    }
    realMoney.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(inputValue)

}

function changeCurrency(){
    const currencyImage = document.querySelector(".flag2")
    if(currencySelect.value == "dolar"){
        convertedMoneyText.innerHTML = "Dólar"
        currencyImage.src = "./assents/dolar.png"
    }
    if(currencySelect.value == "euro"){
        convertedMoneyText.innerHTML = "Euro"
        currencyImage.src = "./assents/euro.png"
    }
    if(currencySelect.value == "libra"){
        convertedMoneyText.innerHTML = "Libra"
        currencyImage.src = "./assents/libra.png"
    }
    if(currencySelect.value == "bitcoin"){
        convertedMoneyText.innerHTML = "Bitcoin"
        currencyImage.src = "./assents/bitcoin.png"
    }    
    convertValues()
}


currencySelect.addEventListener("change", changeCurrency)
convertButton.addEventListener("click", convertValues)
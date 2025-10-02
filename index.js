function interestcalculator (){
   const moneyRef = document.querySelector("#money");
   const RateofinterestRef = document.querySelector("#Rateofinterest");
   const timeRef = document.querySelector("#time");
   const resultDivRef = document.querySelector("#calculate"); 


    let money = Number(moneyRef.value);
    let Rateofinterest = Number(RateofinterestRef.value);
    let time = Number(timeRef.value);
    console.log(money);
    console.log(Rateofinterest);
    console.log(time);


    const calculate=(money * Rateofinterest * time) / 100
    resultDivRef.innerHTML =calculate;
}
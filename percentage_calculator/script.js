const calculateBtn = document.getElementById("calculateBtn");
const numberInput = document.getElementById("number");
const percentageInput = document.getElementById("percentage");
const percentageResult = document.getElementById("percentageResult");
const finalResult = document.getElementById("finalResult");

function calculate() {
  const numValue = parseFloat(numberInput.value);
  const percentageValue = parseFloat(percentageInput.value);
  if (isNaN(numValue) || isNaN(percentageValue)) {
    alert("Please enter a valid number");
    return;
  }
  const result = (numValue * percentageValue) / 100;
  const final = numValue + result;
  //inject into the dom
  percentageResult.textContent = formatNumber(result);
  finalResult.textContent = formatNumber(final);
}
//format currency
function formatNumber(amount) {
  return (
    "$" +
    amount.toLocaleString("en-Us", {
      minimumFractionDigit: 2,
      maximumFractionDigit: 2,
    })
  );
}
calculateBtn.addEventListener("click", calculate);

// script.js

const calculateBtn = document.getElementById("calculateBtn");
const bmiResult = document.getElementById("bmiResult");

calculateBtn.addEventListener("click", function () {
const height = Number(document.getElementById("height").value);
const weight = Number(document.getElementById("weight").value);

if (!height || !weight || height <= 0 || weight <= 0) {
bmiResult.textContent = "Please enter a valid height and weight.";
return;
}

const heightInMetres = height / 100;
const bmi = weight / (heightInMetres * heightInMetres);

let category;

if (bmi < 18.5) {
category = "Underweight";
} else if (bmi < 25) {
category = "Normal";
} else if (bmi < 30) {
category = "Overweight";
} else {
category = "Obese";
}

bmiResult.innerHTML = `Your BMI is <strong>${bmi.toFixed(1)}</strong><br>Category: <strong>${category}</strong>`;
});

const planToggle = document.getElementById("planToggle");
const prices = document.querySelectorAll(".price-value");
const periods = document.querySelectorAll(".period");
const monthlyLabel = document.getElementById("monthlyLabel");
const yearlyLabel = document.getElementById("yearlyLabel");

planToggle.addEventListener("change", function () {
if (planToggle.checked) {
prices.forEach(price => {
price.textContent = price.dataset.yearly;
});

```
periods.forEach(period => {
  period.textContent = "year";
});

monthlyLabel.classList.remove("active-label");
yearlyLabel.classList.add("active-label");
```

} else {
prices.forEach(price => {
price.textContent = price.dataset.monthly;
});

```
periods.forEach(period => {
  period.textContent = "month";
});

yearlyLabel.classList.remove("active-label");
monthlyLabel.classList.add("active-label");
```

}
});

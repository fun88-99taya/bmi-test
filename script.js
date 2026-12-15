const form = document.getElementById("bmi-form");
const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const errorMsg = document.getElementById("error-msg");
const resultBox = document.getElementById("result-box");
const bmiValueEl = document.getElementById("bmi-value");
const bmiCategoryEl = document.getElementById("bmi-category");
const bmiAdviceEl = document.getElementById("bmi-advice");
const resetBtn = document.getElementById("reset-btn");

function evaluateBMI(bmi) {
  if (bmi < 18.5) {
    return {
      label: "Underweight",
      className: "badge--underweight",
      advice: "Your BMI is below the standard range. Consider nutrient-dense meals and light strength training."
    };
  }
  if (bmi < 25) {
    return {
      label: "Normal Weight",
      className: "badge--normal",
      advice: "Your BMI is within the healthy reference range. Keep up your balanced diet and regular activity."
    };
  }
  if (bmi < 30) {
    return {
      label: "Overweight",
      className: "badge--overweight",
      advice: "Your BMI is slightly above the standard range. Regular cardio and mindful portion sizes can help."
    };
  }
  return {
    label: "Obese",
    className: "badge--obese",
    advice: "Your BMI falls into the obese range. Consider a gradual fitness plan or consulting a healthcare professional."
  };
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorMsg.textContent = "";

  const heightCm = parseFloat(heightInput.value);
  const weightKg = parseFloat(weightInput.value);

  if (Number.isNaN(heightCm) || heightCm < 50 || heightCm > 300) {
    errorMsg.textContent = "Please enter a valid height between 50 and 300 cm.";
    resultBox.classList.add("hidden");
    return;
  }

  if (Number.isNaN(weightKg) || weightKg < 10 || weightKg > 500) {
    errorMsg.textContent = "Please enter a valid weight between 10 and 500 kg.";
    resultBox.classList.add("hidden");
    return;
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const roundedBmi = bmi.toFixed(1);
  const info = evaluateBMI(bmi);

  bmiValueEl.textContent = roundedBmi;
  bmiCategoryEl.textContent = info.label;
  bmiCategoryEl.className = `badge ${info.className}`;
  bmiAdviceEl.textContent = info.advice;

  resultBox.classList.remove("hidden");
});

resetBtn.addEventListener("click", () => {
  form.reset();
  errorMsg.textContent = "";
  resultBox.classList.add("hidden");
  heightInput.focus();
});
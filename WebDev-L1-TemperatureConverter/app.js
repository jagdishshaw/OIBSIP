const form = document.querySelector("#converter-form");
const input = document.querySelector("#temperature");
const unitSelect = document.querySelector("#from-unit");
const errorMessage = document.querySelector("#input-error");
const resultStatus = document.querySelector("#result-status");
const resultElements = {
  C: document.querySelector("#result-c"),
  F: document.querySelector("#result-f"),
  K: document.querySelector("#result-k"),
};
const unitNames = { C: "Celsius", F: "Fahrenheit", K: "Kelvin" };
const ABSOLUTE_ZERO_C = -273.15;

function toCelsius(value, unit) {
  if (unit === "F") return (value - 32) * (5 / 9);
  if (unit === "K") return value - 273.15;
  return value;
}

function formatTemperature(value) {
  const rounded = Math.abs(value) < 0.0005 ? 0 : value;
  return new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(rounded);
}

function showError(message) {
  errorMessage.textContent = message;
  input.setAttribute("aria-invalid", "true");
  input.focus();
}

function clearError() {
  errorMessage.textContent = "";
  input.removeAttribute("aria-invalid");
}

function clearResults() {
  Object.values(resultElements).forEach((element) => {
    element.innerHTML = "—<small> </small>";
  });
  document.querySelectorAll(".result-row").forEach((row) => row.classList.remove("is-source"));
}

function convert(value, fromUnit) {
  const celsius = toCelsius(value, fromUnit);
  return {
    C: celsius,
    F: (celsius * 9) / 5 + 32,
    K: celsius + 273.15,
  };
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError();

  const rawValue = input.value.trim();
  if (rawValue === "") {
    clearResults();
    resultStatus.textContent = "WAITING FOR A VALUE";
    showError("Enter a temperature to convert.");
    return;
  }

  const value = Number(rawValue);
  if (!Number.isFinite(value)) {
    clearResults();
    resultStatus.textContent = "CHECK YOUR INPUT";
    showError("Enter a valid number, such as 24 or -5.5.");
    return;
  }

  const fromUnit = unitSelect.value;
  const celsius = toCelsius(value, fromUnit);
  if (celsius < ABSOLUTE_ZERO_C) {
    clearResults();
    resultStatus.textContent = "OUTSIDE THE POSSIBLE RANGE";
    showError(`That is below absolute zero (${fromUnit === "C" ? "−273.15 °C" : fromUnit === "F" ? "−459.67 °F" : "0 K"}). Try a higher value.`);
    return;
  }

  const converted = convert(value, fromUnit);
  Object.entries(converted).forEach(([unit, temperature]) => {
    resultElements[unit].innerHTML = `${formatTemperature(temperature)}<small> ${unit === "K" ? "K" : `°${unit}`}</small>`;
  });

  document.querySelectorAll(".result-row").forEach((row) => {
    row.classList.toggle("is-source", row.dataset.unit === fromUnit);
  });
  resultStatus.textContent = `CONVERTED FROM ${unitNames[fromUnit].toUpperCase()}`;
});

input.addEventListener("input", () => {
  if (errorMessage.textContent) clearError();
});

const form = document.querySelector("#converter-form");
const input = document.querySelector("#temperature");
const unitSelect = document.querySelector("#from-unit");
const errorMessage = document.querySelector("#input-error");
const resultStatus = document.querySelector("#result-status");
const instrumentCard = document.querySelector(".instrument-card");
const copyButton = document.querySelector("#copy-results");
const resultElements = {
  C: document.querySelector("#result-c"),
  F: document.querySelector("#result-f"),
  K: document.querySelector("#result-k"),
};
const unitNames = { C: "Celsius", F: "Fahrenheit", K: "Kelvin" };
const unitLabels = { C: "°C", F: "°F", K: "K" };
const ABSOLUTE_ZERO_C = -273.15;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lastReadings = null;
let copyResetTimer;

function toCelsius(value, unit) {
  if (unit === "F") return ((value - 32) * 5) / 9;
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
  lastReadings = null;
  copyButton.disabled = true;
  copyButton.textContent = "Copy";
  window.clearTimeout(copyResetTimer);
  Object.entries(resultElements).forEach(([unit, element]) => {
    element.innerHTML = `<span class="value-dash">—</span><small>${unitLabels[unit]}</small>`;
    element.dataset.current = "0";
  });
  document.querySelectorAll(".result-row").forEach((row) => {
    row.classList.remove("is-source", "is-revealing");
  });
  instrumentCard.classList.remove("is-converted");
}

function convert(value, fromUnit) {
  const celsius = toCelsius(value, fromUnit);
  return {
    C: celsius,
    F: (celsius * 9) / 5 + 32,
    K: celsius + 273.15,
  };
}

function animateValue(element, target, unit) {
  const start = Number(element.dataset.current || 0);
  const duration = prefersReducedMotion ? 0 : 720;
  const startedAt = performance.now();

  element.innerHTML = `<span class="value-number">${formatTemperature(start)}</span><small>${unitLabels[unit]}</small>`;

  function frame(now) {
    const progress = duration === 0 ? 1 : Math.min((now - startedAt) / duration, 1);
    const eased = 1 - (1 - progress) ** 4;
    const current = start + (target - start) * eased;
    const stableValue = Math.abs(current) < 0.0005 ? 0 : current;
    const number = element.querySelector(".value-number");
    if (number) number.textContent = formatTemperature(stableValue);

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      element.dataset.current = String(target);
      const finalNumber = element.querySelector(".value-number");
      if (finalNumber) finalNumber.textContent = formatTemperature(target);
    }
  }

  requestAnimationFrame(frame);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  clearError();

  const rawValue = input.value.trim();
  if (rawValue === "") {
    clearResults();
    resultStatus.textContent = "WAITING FOR INPUT";
    showError("Enter a temperature to convert.");
    return;
  }

  const value = Number(rawValue);
  if (!Number.isFinite(value)) {
    clearResults();
    resultStatus.textContent = "CHECK YOUR INPUT";
    showError("Enter a valid number, such as 24 or −5.5.");
    return;
  }

  const fromUnit = unitSelect.value;
  const celsius = toCelsius(value, fromUnit);
  if (celsius < ABSOLUTE_ZERO_C - 1e-10) {
    clearResults();
    resultStatus.textContent = "BELOW THE LIMIT";
    const limit = fromUnit === "C" ? "−273.15 °C" : fromUnit === "F" ? "−459.67 °F" : "0 K";
    showError(`That is below absolute zero (${limit}). Try a higher value.`);
    return;
  }

  const converted = convert(value, fromUnit);
  lastReadings = converted;
  copyButton.disabled = false;
  copyButton.textContent = "Copy";
  Object.entries(converted).forEach(([unit, temperature]) => {
    const row = document.querySelector(`.result-row[data-unit="${unit}"]`);
    row.classList.remove("is-revealing");
    void row.offsetWidth;
    row.classList.add("is-revealing");
    animateValue(resultElements[unit], temperature, unit);
    row.classList.toggle("is-source", unit === fromUnit);
  });

  instrumentCard.classList.remove("is-converted");
  void instrumentCard.offsetWidth;
  instrumentCard.classList.add("is-converted");
  resultStatus.textContent = `FROM ${unitNames[fromUnit].toUpperCase()}`;
});

input.addEventListener("input", () => {
  if (errorMessage.textContent) clearError();
});

unitSelect.addEventListener("change", () => {
  if (resultStatus.textContent.startsWith("FROM ")) {
    resultStatus.textContent = `INPUT: ${unitNames[unitSelect.value].toUpperCase()}`;
  }
});

document.querySelectorAll(".quick-values button").forEach((button) => {
  button.addEventListener("click", () => {
    input.value = button.dataset.value;
    unitSelect.value = button.dataset.unit;
    form.requestSubmit();
  });
});

copyButton.addEventListener("click", async () => {
  if (!lastReadings) return;

  const copiedText = ["Temperature conversions", ...Object.entries(lastReadings).map(
    ([unit, value]) => `${unitNames[unit]}: ${formatTemperature(value)} ${unitLabels[unit]}`,
  )].join("\n");

  try {
    await navigator.clipboard.writeText(copiedText);
    resultStatus.textContent = "COPIED TO CLIPBOARD";
    copyButton.textContent = "Copied ✓";
    window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(() => {
      copyButton.textContent = "Copy";
    }, 1800);
  } catch {
    resultStatus.textContent = "CLIPBOARD UNAVAILABLE";
  }
});

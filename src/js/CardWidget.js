import isValid from "./IsValidCard";
import getCardSystem from "./Identificate";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form-inline");
  const inputField = document.querySelector(".form-control");
  const validateBtn = document.querySelector(".btn-success");
  const tooltip = document.querySelector(".tooltip");
  const tooltipInner = tooltip.querySelector(".tooltip-inner");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const cardNum = inputField.value;
    const isValidCard = isValid(cardNum.split(""));

    tooltip.classList.add("in");
    if (cardNum === "") {
      tooltipInner.textContent = "Please insert a credit card number";
    } else {
      form.classList.remove("is-invalid", "is-invalid");
      if (isValidCard) {
        form.classList.add("is-valid");
        tooltipInner.textContent = "✅ Card is valid";
      } else {
        form.classList.add("is-invalid");
        tooltipInner.textContent = "❌ Card is invalid";
      }
    }
  });

  inputField.addEventListener("input", (e) => {
    e.preventDefault();
    const cardNum = inputField.value;

    if (/[^0-9]/.test(cardNum) || cardNum === "") {
      tooltip.classList.add("in");
      tooltipInner.textContent = "Please insert a credit card number";
      document.querySelectorAll(".card").forEach((card) => {
        card.classList.remove("cdisabled");
      });
      return;
    } else {
      tooltip.classList.remove("in");
    }

    const cardSystem = getCardSystem(cardNum);
    const systemName = document.querySelector(`.${cardSystem}`);

    if (systemName) {
      document.querySelectorAll(".card").forEach((card) => {
        card.classList.add("cdisabled");
      });
      systemName.classList.remove("cdisabled");
    } else {
      document.querySelectorAll(".card").forEach((card) => {
        card.classList.remove("cdisabled");
      });
    }
  });

  validateBtn.addEventListener("click", (e) => {
    e.preventDefault();
    const cardNum = inputField.value;
    const isValidCard = isValid(cardNum.split(""));

    tooltip.classList.add("in");
    if (cardNum === "") {
      tooltipInner.textContent = "Please insert a credit card number";
    } else {
      form.classList.remove("is-invalid", "is-invalid");
      if (isValidCard) {
        form.classList.add("is-valid");
        tooltipInner.textContent = "✅ Card is valid";
      } else {
        form.classList.add("is-invalid");
        tooltipInner.textContent = "❌ Card is invalid";
      }
    }
  });
});

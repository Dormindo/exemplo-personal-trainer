"use strict";

const WHATSAPP_PLACEHOLDER = "5500000000000";

const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector("#menu-principal");
const bookingForm = document.querySelector("#booking-form");
const planSelect = document.querySelector("#plano");
const feedback = document.querySelector("#form-feedback");
const messagePreview = document.querySelector("#message-preview");
const previewText = document.querySelector("#preview-text");
const whatsappLink = document.querySelector("#whatsapp-link");
const dateInput = document.querySelector("#data");

function setMenuOpen(isOpen) {
  if (!menuButton || !mainNav) return;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  mainNav.classList.toggle("is-open", isOpen);
}

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setMenuOpen(false);
    }
  });
}

document.querySelectorAll(".plan-link").forEach((link) => {
  link.addEventListener("click", () => {
    if (planSelect && link.dataset.plan) {
      planSelect.value = link.dataset.plan;
      planSelect.removeAttribute("aria-invalid");
    }
  });
});

function setMinimumDate() {
  if (!dateInput) return;
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000);
  dateInput.min = localDate.toISOString().slice(0, 10);
}

function formatDate(value) {
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

function showFeedback(message, type) {
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = `form-feedback ${type}`;
}

function validateField(field) {
  const isValid = field.value.trim() !== "";
  field.setAttribute("aria-invalid", String(!isValid));
  return isValid;
}

setMinimumDate();

if (bookingForm) {
  bookingForm.addEventListener("input", (event) => {
    if (event.target.matches("[required]")) {
      validateField(event.target);
    }
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(bookingForm);
    const values = {
      nome: String(formData.get("nome") || "").trim(),
      objetivo: String(formData.get("objetivo") || "").trim(),
      plano: String(formData.get("plano") || "").trim(),
      data: String(formData.get("data") || "").trim(),
      horario: String(formData.get("horario") || "").trim(),
      mensagem: String(formData.get("mensagem") || "").trim(),
    };

    const requiredFields = bookingForm.querySelectorAll("[required]");
    let firstInvalidField = null;

    requiredFields.forEach((field) => {
      if (!validateField(field) && !firstInvalidField) {
        firstInvalidField = field;
      }
    });

    if (firstInvalidField) {
      showFeedback("Preencha todos os campos obrigatórios para gerar a mensagem demo.", "error");
      messagePreview.hidden = true;
      firstInvalidField.focus();
      return;
    }

    const lines = [
      "Olá! Quero agendar uma avaliação demonstrativa.",
      "",
      `Nome: ${values.nome}`,
      `Objetivo: ${values.objetivo}`,
      `Plano de interesse: ${values.plano}`,
      `Data preferida: ${formatDate(values.data)}`,
      `Horário preferido: ${values.horario}`,
    ];

    if (values.mensagem) {
      lines.push(`Mensagem adicional: ${values.mensagem}`);
    }

    const message = lines.join("\n");
    const whatsappUrl = `https://wa.me/${WHATSAPP_PLACEHOLDER}?text=${encodeURIComponent(message)}`;

    previewText.textContent = message;
    whatsappLink.href = whatsappUrl;
    messagePreview.hidden = false;
    showFeedback("Mensagem demo gerada. Confira a prévia abaixo; o número é apenas um placeholder.", "success");
  });
}

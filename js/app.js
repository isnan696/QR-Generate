import { downloadPNG } from "./download.js";
import { clearQRCode, updateQRCode } from "./qr.js";
import { hideLoading, showLoading, showToast, toggleButtons, updateInputType } from "./ui.js";
import { copyToClipboard, isValidURL } from "./utils.js";

const elements = {
  form: document.querySelector("#qr-form"),
  input: document.querySelector("#qr-input"),
  inputType: document.querySelector("#input-type"),
  qrCode: document.querySelector("#qr-code"),
  emptyState: document.querySelector("#empty-state"),
  loader: document.querySelector("#loader"),
  toast: document.querySelector("#toast"),
  copyButton: document.querySelector("#copy-button"),
  clearButton: document.querySelector("#clear-button"),
  downloadButton: document.querySelector("#download-button"),
};

let currentText = "";

/**
 * Reset application to initial state.
 *
 * @returns {void}
 */
const resetApplication = () => {
  currentText = "";
  elements.form.reset();
  clearQRCode(elements.qrCode);
  elements.emptyState.hidden = false;
  updateInputType(elements.inputType, false, false);
  toggleButtons([elements.copyButton, elements.downloadButton], false);
  elements.input.focus();
};

/**
 * Generate QR Code from user input.
 *
 * @returns {void}
 */
const handleGenerate = () => {
  const text = elements.input.value.trim();

  if (!text) {
    showToast(elements.toast, "Input tidak boleh kosong.", "error");
    elements.input.focus();
    return;
  }

  showLoading(elements.loader);

  window.setTimeout(() => {
    try {
      currentText = text;
      updateQRCode(elements.qrCode, text);
      elements.emptyState.hidden = true;
      toggleButtons([elements.copyButton, elements.downloadButton], true);
      showToast(elements.toast, "QR Code berhasil dibuat.", "success");
    } catch {
      showToast(elements.toast, "QR Code gagal dibuat.", "error");
    } finally {
      hideLoading(elements.loader);
    }
  }, 220);
};

/**
 * Copy current input text.
 *
 * @returns {Promise<void>}
 */
const handleCopy = async () => {
  try {
    await copyToClipboard(currentText);
    showToast(elements.toast, "Teks berhasil disalin.", "success");
  } catch {
    showToast(elements.toast, "Gagal menyalin teks.", "error");
  }
};

/**
 * Download current QR image.
 *
 * @returns {void}
 */
const handleDownload = () => {
  try {
    downloadPNG(elements.qrCode);
    showToast(elements.toast, "QR Code berhasil diunduh.", "success");
  } catch {
    showToast(elements.toast, "QR Code belum tersedia.", "error");
  }
};

/**
 * Bind all UI events.
 *
 * @returns {void}
 */
const bindEvents = () => {
  elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    handleGenerate();
  });

  elements.input.addEventListener("input", () => {
    const value = elements.input.value.trim();
    updateInputType(elements.inputType, isValidURL(value), Boolean(value));
  });

  elements.copyButton.addEventListener("click", handleCopy);
  elements.clearButton.addEventListener("click", resetApplication);
  elements.downloadButton.addEventListener("click", handleDownload);
};

/**
 * Initialize QR Generator Pro.
 *
 * @returns {void}
 */
const init = () => {
  bindEvents();
  resetApplication();
};

init();

const QR_SIZE = 300;
const QR_DARK_COLOR = "#000000";
const QR_LIGHT_COLOR = "#ffffff";

/**
 * Clear generated QR Code.
 *
 * @param {HTMLElement} qrElement
 * @returns {void}
 */
export const clearQRCode = (qrElement) => {
  qrElement.textContent = "";
  qrElement.classList.remove("is-visible");
};

/**
 * Generate QR Code from text.
 *
 * @param {HTMLElement} qrElement
 * @param {string} text
 * @returns {void}
 */
export const generateQRCode = (qrElement, text) => {
  if (!window.QRCode) {
    throw new Error("QRCode library is not loaded.");
  }

  clearQRCode(qrElement);

  new window.QRCode(qrElement, {
    text,
    width: QR_SIZE,
    height: QR_SIZE,
    colorDark: QR_DARK_COLOR,
    colorLight: QR_LIGHT_COLOR,
    correctLevel: window.QRCode.CorrectLevel.H,
  });

  qrElement.classList.add("is-visible");
};

/**
 * Update displayed QR Code.
 *
 * @param {HTMLElement} qrElement
 * @param {string} text
 * @returns {void}
 */
export const updateQRCode = (qrElement, text) => {
  generateQRCode(qrElement, text);
};

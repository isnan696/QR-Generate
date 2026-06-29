import { downloadFile } from "./utils.js";

/**
 * Download QR Code as PNG.
 *
 * @param {HTMLElement} qrElement
 * @returns {void}
 */
export const downloadPNG = (qrElement) => {
  const canvas = qrElement.querySelector("canvas");
  const image = qrElement.querySelector("img");
  const source = canvas ? canvas.toDataURL("image/png") : image?.src;

  if (!source) {
    throw new Error("QR image is not available.");
  }

  downloadFile(source, "qr-code.png");
};

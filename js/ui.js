let toastTimer = null;

/**
 * Show toast notification.
 *
 * @param {HTMLElement} toastElement
 * @param {string} message
 * @param {"success" | "error" | "warning"} type
 * @returns {void}
 */
export const showToast = (toastElement, message, type = "success") => {
  clearTimeout(toastTimer);
  toastElement.textContent = message;
  toastElement.className = `toast toast--${type} is-visible`;

  toastTimer = setTimeout(() => {
    toastElement.className = "toast";
  }, 2600);
};

/**
 * Show loading animation.
 *
 * @param {HTMLElement} loaderElement
 * @returns {void}
 */
export const showLoading = (loaderElement) => {
  loaderElement.hidden = false;
};

/**
 * Hide loading animation.
 *
 * @param {HTMLElement} loaderElement
 * @returns {void}
 */
export const hideLoading = (loaderElement) => {
  loaderElement.hidden = true;
};

/**
 * Toggle action buttons.
 *
 * @param {HTMLButtonElement[]} buttons
 * @param {boolean} enabled
 * @returns {void}
 */
export const toggleButtons = (buttons, enabled) => {
  buttons.forEach((button) => {
    button.disabled = !enabled;
  });
};

/**
 * Update input type helper text.
 *
 * @param {HTMLElement} element
 * @param {boolean} isUrl
 * @param {boolean} hasValue
 * @returns {void}
 */
export const updateInputType = (element, isUrl, hasValue) => {
  if (!hasValue) {
    element.textContent = "Masukkan teks untuk mulai membuat QR Code.";
    return;
  }

  element.textContent = isUrl ? "Terdeteksi sebagai URL." : "Terdeteksi sebagai plain text.";
};

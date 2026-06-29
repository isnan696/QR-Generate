/**
 * Check whether text is a valid URL.
 *
 * @param {string} text
 * @returns {boolean}
 */
export const isValidURL = (text) => {
  try {
    const url = new URL(text);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

/**
 * Copy text to clipboard.
 *
 * @param {string} text
 * @returns {Promise<void>}
 */
export const copyToClipboard = async (text) => {
  await navigator.clipboard.writeText(text);
};

/**
 * Download a file from a browser URL.
 *
 * @param {string} url
 * @param {string} filename
 * @returns {void}
 */
export const downloadFile = (url, filename) => {
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
};

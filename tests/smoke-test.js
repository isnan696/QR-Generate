const resultsElement = document.querySelector("#results");
const frameElement = document.querySelector("#app-frame");

const addResult = (name, passed, detail = "") => {
  const item = document.createElement("div");
  item.className = "result " + (passed ? "result--pass" : "result--fail");
  item.textContent = (passed ? "PASS" : "FAIL") + " - " + name + (detail ? ": " + detail : "");
  resultsElement.appendChild(item);
};

const assert = (condition, name, detail = "") => {
  addResult(name, Boolean(condition), detail);
  return Boolean(condition);
};

const wait = (duration) => new Promise((resolve) => {
  window.setTimeout(resolve, duration);
});

frameElement.addEventListener("load", async () => {
  const appWindow = frameElement.contentWindow;
  const appDocument = frameElement.contentDocument;

  const input = appDocument.querySelector("#qr-input");
  const form = appDocument.querySelector("#qr-form");
  const qrCode = appDocument.querySelector("#qr-code");
  const copyButton = appDocument.querySelector("#copy-button");
  const downloadButton = appDocument.querySelector("#download-button");
  const clearButton = appDocument.querySelector("#clear-button");

  assert(input, "Textarea tersedia");
  assert(form, "Form tersedia");
  assert(copyButton?.disabled === true, "Copy button nonaktif saat awal");
  assert(downloadButton?.disabled === true, "Download button nonaktif saat awal");

  input.value = "https://github.com";
  input.dispatchEvent(new appWindow.Event("input", { bubbles: true }));
  form.dispatchEvent(new appWindow.Event("submit", { bubbles: true, cancelable: true }));

  await wait(500);

  assert(qrCode.querySelector("canvas"), "QR canvas berhasil dibuat");
  assert(qrCode.classList.contains("is-visible"), "QR preview terlihat");
  assert(copyButton.disabled === false, "Copy button aktif setelah generate");
  assert(downloadButton.disabled === false, "Download button aktif setelah generate");

  clearButton.click();
  await wait(100);

  assert(input.value === "", "Input kosong setelah clear");
  assert(!qrCode.querySelector("canvas"), "QR hilang setelah clear");
  assert(copyButton.disabled === true, "Copy button nonaktif setelah clear");
  assert(downloadButton.disabled === true, "Download button nonaktif setelah clear");
});

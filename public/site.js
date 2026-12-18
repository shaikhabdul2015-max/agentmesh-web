import { boot } from "./runtime/agent-runner.bundle.js";

const siteBase = new URL("./", import.meta.url).href;
const status = document.querySelector("#assistant-status");

boot("#agent-app", {
  originUrl: siteBase,
  sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
}).then(() => {
  if (status) status.textContent = "Assistant connected to this page.";
}).catch((err) => {
  if (status) status.textContent = "Error: " + err.message;
});

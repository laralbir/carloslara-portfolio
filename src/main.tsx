import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

/**
 * Wait briefly for any async-loaded production app CSS (`media="print"`) before mounting React
 * so Tailwind layout rules are active on first mount and SVGs cannot trigger a CLS jump.
 */
function waitForAppStyles(): Promise<void> {
  if (typeof document === "undefined") return Promise.resolve();
  const pendingLinks = Array.from(
    document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"][media="print"][href*="/assets/"]')
  );
  if (pendingLinks.length === 0) return Promise.resolve();

  return new Promise((resolve) => {
    let settled = false;
    let remaining = pendingLinks.length;
    const finish = () => {
      if (settled) return;
      settled = true;
      resolve();
    };
    const timer = setTimeout(finish, 1500);

    for (const link of pendingLinks) {
      if (link.sheet) {
        remaining -= 1;
        if (remaining <= 0) {
          clearTimeout(timer);
          finish();
          return;
        }
        continue;
      }
      const onDone = () => {
        remaining -= 1;
        if (remaining <= 0) {
          clearTimeout(timer);
          finish();
        }
      };
      link.addEventListener("load", onDone, { once: true });
      link.addEventListener("error", onDone, { once: true });
    }
  });
}

function mountApp() {
  const rootElement = document.getElementById("root");
  if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }
}

waitForAppStyles().then(mountApp);

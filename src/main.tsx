import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/cairo";
import "./index.css";
import App from "./template/App";
import { LangProvider, ThemeProvider } from "./kit/i18n";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <LangProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </LangProvider>
  </React.StrictMode>,
);

// Used by the screenshot script to size full-page captures. Harmless in production.
setInterval(() => document.documentElement.setAttribute("data-h", String(document.documentElement.scrollHeight)), 300);

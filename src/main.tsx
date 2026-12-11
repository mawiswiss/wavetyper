import React from "react";
import ReactDOM from "react-dom/client";
import { getCurrentWindow } from "@tauri-apps/api/window";
import App from "./App";
import { loadPro } from "./lib/pro";
import { loadSettings, restoreSettings, settingsMissing } from "./lib/settings";
import { applyTheme, watchSystemTheme } from "./lib/theme";
import "./styles/index.css";

const view = "__TAURI_INTERNALS__" in window ? getCurrentWindow().label : "main";

function start() {
  void applyTheme(loadSettings().theme).catch(() => {});
  watchSystemTheme();

  const root = ReactDOM.createRoot(document.getElementById("root") as HTMLElement);
  if (view === "main") {
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
    return;
  }
  document.documentElement.dataset.view = view;
  void loadPro.then((pro) => pro && root.render(<pro.Floating view={view} />));
}

if (settingsMissing()) void restoreSettings().finally(start);
else start();

import {
  FONT_FAMILY,
  FONT_STYLESHEET_URL,
  buildWidgetConfigs,
  parseShowParam
} from "./config.js";
import { renderHud } from "./hud.js";
import { renderMissingKeyScreen } from "./setup.js";

(function init() {
  const fontLink = document.getElementById("rtirl-font-link");
  if (fontLink) {
    fontLink.href = FONT_STYLESHEET_URL;
  }

  const root = document.documentElement;
  root.style.setProperty("--hud-font", `"${FONT_FAMILY}", Arial, sans-serif`);
  root.style.setProperty("--hud-color", "rgba(255, 255, 255, 1)");

  const params = new URLSearchParams(window.location.search);
  const key = (params.get("key") || "").trim();
  const dashboardEl = document.getElementById("dashboard");

  if (!key) {
    renderMissingKeyScreen(dashboardEl);
    return;
  }

  const widgetKeys = Object.keys(buildWidgetConfigs(key));
  const selected = parseShowParam(params.get("show"), widgetKeys);

  renderHud({
    key,
    selected,
    statsEl: document.getElementById("stats"),
    mapContainerEl: document.getElementById("map-container"),
    mapIframeEl: document.getElementById("map")
  });
})();

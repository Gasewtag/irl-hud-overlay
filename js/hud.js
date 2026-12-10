import { buildMapUrl, buildWidgetConfigs } from "./config.js";

export function renderHud({ key, selected, statsEl, mapContainerEl, mapIframeEl }) {
  const widgets = buildWidgetConfigs(key);
  const hasMap = selected.includes("map");
  const statItems = selected.filter((name) => name !== "map");

  if (statItems.length === 1 && !hasMap) {
    statsEl.classList.add("single-without-map");
  }

  selected.forEach((name) => {
    if (name === "map") {
      mapIframeEl.src = buildMapUrl(key);
      mapContainerEl.style.display = "";
      return;
    }

    const cfg = widgets[name];
    const statCard = document.createElement("div");
    statCard.className = "stat";

    const valueBox = document.createElement("div");
    valueBox.className = "value-box";

    const iframe = document.createElement("iframe");
    iframe.id = name;
    iframe.title = cfg.title;
    iframe.src = cfg.src;

    const labelEl = document.createElement("div");
    labelEl.className = "stat-label";
    labelEl.textContent = cfg.label;

    valueBox.appendChild(iframe);
    statCard.appendChild(valueBox);
    statCard.appendChild(labelEl);
    statsEl.appendChild(statCard);
  });
}

const WIDGET_OPTIONS = [
  { id: "speed", en: "Speed", ru: "Скорость" },
  { id: "distance", en: "Distance", ru: "Дистанция" },
  { id: "elevation", en: "Elevation", ru: "Высота" },
  { id: "clock", en: "Local Time", ru: "Время" },
  { id: "map", en: "Map", ru: "Карта" }
];

const TRANSLATIONS = {
  en: {
    title: "Pull Key Required",
    subtitle:
      "The key (Pull Key) parameter is not specified in the URL. Generate your overlay link below.",
    keyLabel: "Pull Key",
    keyPlaceholder: "Paste your Pull Key here",
    widgetsLabel: "Widgets",
    urlLabel: "Overlay URL",
    allWidgetsNote: "All widgets are shown by default when show is omitted.",
    customWidgetsNote: "Selected widgets will be shown in this order.",
    noWidgetsNote: "Select at least one widget or all widgets will be shown.",
    copyBtn: "Copy URL",
    copiedBtn: "Copied",
    guideTitle: "Quick Setup",
    steps: [
      {
        title: "Get your keys on RealtimeIRL",
        desc: 'Sign in at <a class="setup-link" href="https://rtirl.com/" target="_blank" rel="noopener noreferrer">rtirl.com</a>, copy your <strong>Pull Key</strong> for the overlay, and paste your <strong>Publish Key</strong> into the RealtimeIRL mobile app.'
      },
      {
        title: "Build your overlay link",
        desc: 'Paste your Pull Key into the generator above, or append <code class="setup-inline-code">?key=YOUR_PULL_KEY</code> to the end of this page URL.'
      },
      {
        title: "Connect to PRISM Live or OBS",
        desc: "Add the generated URL as a Web / Browser Source in PRISM Live or OBS, and enable broadcasting in the RealtimeIRL app before going live."
      }
    ]
  },
  ru: {
    title: "Требуется Pull Key",
    subtitle:
      "Параметр key (Pull Key) не указан в ссылке. Соберите готовую ссылку для оверлея ниже.",
    keyLabel: "Pull Key",
    keyPlaceholder: "Вставьте ваш Pull Key",
    widgetsLabel: "Виджеты",
    urlLabel: "Ссылка оверлея",
    allWidgetsNote: "Если параметр show не указан, отображаются все виджеты.",
    customWidgetsNote: "Будут отображаться только выбранные виджеты.",
    noWidgetsNote: "Выберите хотя бы один виджет, иначе отобразятся все.",
    copyBtn: "Copy URL",
    copiedBtn: "Скопировано",
    guideTitle: "Быстрая настройка",
    steps: [
      {
        title: "Получите ключи на RealtimeIRL",
        desc: 'Войдите на <a class="setup-link" href="https://rtirl.com/" target="_blank" rel="noopener noreferrer">rtirl.com</a> и скопируйте <strong>Pull Key</strong> (а <strong>Publish Key</strong> вставьте в мобильное приложение RealtimeIRL).'
      },
      {
        title: "Соберите ссылку оверлея",
        desc: 'Вставьте Pull Key в генератор выше или добавьте <code class="setup-inline-code">?key=YOUR_PULL_KEY</code> в конец URL.'
      },
      {
        title: "Подключите в PRISM Live или OBS",
        desc: "Добавьте готовую ссылку как веб-источник в PRISM Live / OBS и включите трансляцию в приложении RealtimeIRL перед началом стрима."
      }
    ]
  }
};

function getBaseUrl() {
  const { origin, pathname, protocol } = window.location;
  if (protocol === "http:" || protocol === "https:") {
    return origin + pathname;
  }
  return "https://<username>.github.io/irl-hud-overlay/";
}

export function renderMissingKeyScreen(container) {
  let currentLang = "en";
  const baseUrl = getBaseUrl();
  const selectedWidgets = new Set(WIDGET_OPTIONS.map((item) => item.id));

  document.documentElement.classList.add("setup-mode");
  document.body.classList.add("setup-mode");
  container.innerHTML = "";

  const shell = document.createElement("main");
  shell.className = "setup-shell";

  // Header
  const header = document.createElement("header");
  header.className = "setup-header";

  const brand = document.createElement("h1");
  brand.className = "setup-brand";
  brand.textContent = "IRL Live HUD";

  const langSwitch = document.createElement("div");
  langSwitch.className = "lang-switch";
  langSwitch.setAttribute("role", "group");
  langSwitch.setAttribute("aria-label", "Language");

  const enBtn = document.createElement("button");
  enBtn.type = "button";
  enBtn.className = "lang-btn";
  enBtn.textContent = "EN";

  const ruBtn = document.createElement("button");
  ruBtn.type = "button";
  ruBtn.className = "lang-btn";
  ruBtn.textContent = "RU";

  langSwitch.appendChild(enBtn);
  langSwitch.appendChild(ruBtn);
  header.appendChild(brand);
  header.appendChild(langSwitch);

  // Generator card
  const generatorCard = document.createElement("section");
  generatorCard.className = "setup-card";

  const intro = document.createElement("div");
  intro.className = "setup-intro";
  const cardTitle = document.createElement("h2");
  cardTitle.className = "setup-card-title";
  const cardSubtitle = document.createElement("p");
  cardSubtitle.className = "setup-card-subtitle";
  intro.appendChild(cardTitle);
  intro.appendChild(cardSubtitle);

  const keyField = document.createElement("div");
  keyField.className = "setup-field";
  const keyLabel = document.createElement("label");
  keyLabel.className = "setup-label";
  keyLabel.htmlFor = "pull-key-input";
  const keyInput = document.createElement("input");
  keyInput.id = "pull-key-input";
  keyInput.type = "text";
  keyInput.className = "setup-input";
  keyInput.autocomplete = "off";
  keyInput.spellcheck = false;
  keyField.appendChild(keyLabel);
  keyField.appendChild(keyInput);

  const widgetsField = document.createElement("div");
  widgetsField.className = "setup-field";
  const widgetsLabel = document.createElement("span");
  widgetsLabel.className = "setup-label";
  const widgetGrid = document.createElement("div");
  widgetGrid.className = "widget-grid";

  const widgetLabelNodes = new Map();
  WIDGET_OPTIONS.forEach((opt) => {
    const chip = document.createElement("label");
    chip.className = "widget-chip";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = opt.id;
    checkbox.checked = true;

    const textSpan = document.createElement("span");
    widgetLabelNodes.set(opt.id, textSpan);

    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        selectedWidgets.add(opt.id);
      } else {
        selectedWidgets.delete(opt.id);
      }
      updateUrlPreview();
    });

    chip.appendChild(checkbox);
    chip.appendChild(textSpan);
    widgetGrid.appendChild(chip);
  });

  widgetsField.appendChild(widgetsLabel);
  widgetsField.appendChild(widgetGrid);

  const urlField = document.createElement("div");
  urlField.className = "setup-field";
  const urlLabel = document.createElement("span");
  urlLabel.className = "setup-label";

  const urlOutputGroup = document.createElement("div");
  urlOutputGroup.className = "url-output-group";

  const urlPreviewBox = document.createElement("div");
  urlPreviewBox.className = "url-preview-box";
  const urlBaseNode = document.createTextNode(baseUrl);
  const urlQuerySpan = document.createElement("span");
  urlQuerySpan.className = "url-preview-placeholder";
  urlPreviewBox.appendChild(urlBaseNode);
  urlPreviewBox.appendChild(urlQuerySpan);

  const urlActions = document.createElement("div");
  urlActions.className = "url-actions";
  const urlNote = document.createElement("span");
  urlNote.className = "url-note";
  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "copy-primary-btn";

  urlActions.appendChild(urlNote);
  urlActions.appendChild(copyBtn);
  urlOutputGroup.appendChild(urlPreviewBox);
  urlOutputGroup.appendChild(urlActions);
  urlField.appendChild(urlLabel);
  urlField.appendChild(urlOutputGroup);

  generatorCard.appendChild(intro);
  generatorCard.appendChild(keyField);
  generatorCard.appendChild(widgetsField);
  generatorCard.appendChild(urlField);

  // 3-Step Guide card
  const guideCard = document.createElement("section");
  guideCard.className = "setup-card";
  const guideTitle = document.createElement("h2");
  guideTitle.className = "setup-card-title";
  const stepsList = document.createElement("ol");
  stepsList.className = "steps-list";

  guideCard.appendChild(guideTitle);
  guideCard.appendChild(stepsList);

  shell.appendChild(header);
  shell.appendChild(generatorCard);
  shell.appendChild(guideCard);
  container.appendChild(shell);

  let copyResetTimer = null;

  function buildQueryString() {
    const rawKey = keyInput.value.trim();
    const keyPart = rawKey ? encodeURIComponent(rawKey) : "YOUR_PULL_KEY";
    const orderedSelected = WIDGET_OPTIONS.map((w) => w.id).filter((id) =>
      selectedWidgets.has(id)
    );

    if (
      orderedSelected.length === 0 ||
      orderedSelected.length === WIDGET_OPTIONS.length
    ) {
      return `?key=${keyPart}`;
    }

    return `?key=${keyPart}&show=${orderedSelected.join(",")}`;
  }

  function updateUrlPreview() {
    const query = buildQueryString();
    urlQuerySpan.textContent = query;

    const t = TRANSLATIONS[currentLang];
    if (selectedWidgets.size === 0) {
      urlNote.textContent = t.noWidgetsNote;
    } else if (selectedWidgets.size === WIDGET_OPTIONS.length) {
      urlNote.textContent = t.allWidgetsNote;
    } else {
      urlNote.textContent = t.customWidgetsNote;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    const t = TRANSLATIONS[lang];

    enBtn.classList.toggle("is-active", lang === "en");
    ruBtn.classList.toggle("is-active", lang === "ru");
    enBtn.setAttribute("aria-pressed", String(lang === "en"));
    ruBtn.setAttribute("aria-pressed", String(lang === "ru"));

    cardTitle.textContent = t.title;
    cardSubtitle.textContent = t.subtitle;
    keyLabel.textContent = t.keyLabel;
    keyInput.placeholder = t.keyPlaceholder;
    widgetsLabel.textContent = t.widgetsLabel;
    urlLabel.textContent = t.urlLabel;
    copyBtn.textContent = t.copyBtn;
    guideTitle.textContent = t.guideTitle;

    WIDGET_OPTIONS.forEach((opt) => {
      const node = widgetLabelNodes.get(opt.id);
      if (node) {
        node.textContent = opt[lang];
      }
    });

    stepsList.innerHTML = "";
    t.steps.forEach((step, index) => {
      const li = document.createElement("li");
      li.className = "step-item";

      const num = document.createElement("span");
      num.className = "step-num";
      num.textContent = String(index + 1);

      const body = document.createElement("div");
      body.className = "step-body";

      const title = document.createElement("div");
      title.className = "step-title";
      title.textContent = step.title;

      const desc = document.createElement("div");
      desc.className = "step-desc";
      desc.innerHTML = step.desc;

      body.appendChild(title);
      body.appendChild(desc);
      li.appendChild(num);
      li.appendChild(body);
      stepsList.appendChild(li);
    });

    updateUrlPreview();
  }

  keyInput.addEventListener("input", updateUrlPreview);
  enBtn.addEventListener("click", () => applyLanguage("en"));
  ruBtn.addEventListener("click", () => applyLanguage("ru"));

  copyBtn.addEventListener("click", async () => {
    const fullUrl = `${baseUrl}${buildQueryString()}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      copyBtn.textContent = TRANSLATIONS[currentLang].copiedBtn;
      if (copyResetTimer) {
        clearTimeout(copyResetTimer);
      }
      copyResetTimer = setTimeout(() => {
        copyBtn.textContent = TRANSLATIONS[currentLang].copyBtn;
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; ignore silently.
    }
  });

  applyLanguage(currentLang);
}

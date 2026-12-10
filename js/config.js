export const FONT_FAMILY = "Barlow";
export const FONT_STYLESHEET_URL =
  "https://fonts.googleapis.com/css2?family=Barlow:wght@400;600;700;900&display=swap";
export const TIME_FORMAT = "T";
export const DEFAULT_SHOW = ["speed", "distance", "elevation", "clock", "map"];

export const ALIASES = {
  time: "clock",
  altitude: "elevation"
};

export const RTIRL_BASE_URL = "https://overlays.rtirl.com/";

const DEFAULT_CSS_TEXT = [
  "color: rgba(255, 255, 255, 1)",
  "font-size: 30px",
  `font-family: ${FONT_FAMILY}`,
  "font-weight: normal",
  "font-style: normal",
  "transform: rotate(0deg)",
  "background-color: rgba(255, 255, 255, 0)",
  "border-color: rgba(255, 255, 255, 1)",
  "border-width: 0px",
  "border-style: solid",
  "text-align: center",
  "border-radius: 0% 0% 0% 0%",
  "padding: 0px",
  "-webkit-text-stroke-width: 0px",
  "-webkit-text-stroke-color: rgba(255, 255, 255, 1)",
  "text-shadow: 0px 0px 0px rgba(255, 255, 255, 1)"
].join(";\n") + ";";

function encodeBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function buildWidgetConfigs(key) {
  const cssB64 = encodeBase64Utf8(DEFAULT_CSS_TEXT);
  const fontB64 = encodeBase64Utf8(FONT_STYLESHEET_URL);
  const commonQuery =
    "&css=" + encodeURIComponent(cssB64) +
    "&font=" + encodeURIComponent(fontB64);

  const makeUrl = (path, extraQuery = "") =>
    RTIRL_BASE_URL + path + "?key=" + encodeURIComponent(key) + commonQuery + extraQuery;

  return {
    speed: {
      label: "SPEED",
      title: "Speed",
      src: makeUrl("speed/kmh.html")
    },
    distance: {
      label: "DISTANCE",
      title: "Distance",
      src: makeUrl("distance/km.html")
    },
    elevation: {
      label: "ELEVATION",
      title: "Elevation",
      src: makeUrl("altitude/meters.html")
    },
    clock: {
      label: "LOCAL TIME",
      title: "Local time",
      src: makeUrl("datetime/luxon.html", "&lang=en&format=" + encodeURIComponent(TIME_FORMAT))
    }
  };
}

export function buildMapUrl(key) {
  return (
    RTIRL_BASE_URL +
    "generic.html?key=" +
    encodeURIComponent(key) +
    "&zoom=15&lang=en&fullscreen=1"
  );
}

export function parseShowParam(rawShow, widgetKeys) {
  if (!rawShow) {
    return DEFAULT_SHOW.slice();
  }

  return rawShow
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .map((item) => ALIASES[item] || item)
    .filter(
      (item, idx, arr) =>
        (item === "map" || widgetKeys.includes(item)) &&
        arr.indexOf(item) === idx
    );
}

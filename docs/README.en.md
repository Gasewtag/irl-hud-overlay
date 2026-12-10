# IRL Live HUD (English)

[Back to main README](../README.md) | [Русский](./README.ru.md)

A single customizable HTML overlay for IRL streams (cycling, hiking, walking, and outdoor broadcasts) that lets you display **all widgets at once** or **only selected widgets** (**Speed**, **Distance**, **Elevation**, **Local Time (24h)**, and **Live Map**) in one web source. Built for streaming apps with limited overlay slots (such as **PRISM Live Studio**).

![Full HUD](../screenshots/full-hud.png)

## Features
- **Flexible widget selection via URL:** Show the full HUD by default or pick specific blocks (`speed`, `distance`, `elevation`, `clock`, `map`) in any order using `?show=`.
- **Smart single-widget sizing:** A single stat block stretches full width above the map when paired with `map`, and stays compact (matching half-width / two-column sizing) when shown without a map.
- **Transparent background:** Layers cleanly over your camera or stream scene.
- **100% Free Hosting:** Runs completely free on your own **GitHub Pages**.

## Setup Guide

### 1. Sign In to RTIRL and Copy Your Keys
1. Go to **[RealtimeIRL (RTIRL)](https://rtirl.com/)** and sign in with your streaming account (for example, **Twitch**).
2. Open your keys/settings on RTIRL and copy your **Publish Key** (for the mobile app) and **Pull Key** (for the overlay URL).

### 2. Download and Set Up the Mobile App (iPhone / Android)
1. Install the **RealtimeIRL** app on your phone:
   - **iPhone (App Store):** [RealtimeIRL on the App Store](https://apps.apple.com/pt/app/realtimeirl/id1558493719?l=en-GB)
   - **Android (Google Play):** [RealtimeIRL on Google Play](https://play.google.com/store/apps/details?id=com.rtirl.beacon&hl=en)
2. Grant location permissions so the app can track your movement.
3. Open the app settings and paste your **Publish Key**.

### 3. Host Your Own Copy on GitHub Pages (Completely Free)
1. Sign in to **GitHub** and click **Fork** at the top right of this repository to copy the project to your own GitHub account (or create a new public repository and upload the project files).
2. Open your copied repository and go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose your branch (for example, `main`) and folder (`/ (root)`), then click **Save**.
5. Wait 1–2 minutes and refresh the page — GitHub Pages will display your free public link (`https://<your-github-username>.github.io/irl-hud-overlay/`).

### 4. Choose Widgets and Add to Your Streaming App (e.g., PRISM Live)
Add `?key=YOUR_PULL_KEY` to your GitHub Pages URL. If you omit `show`, **all widgets (Speed, Distance, Elevation, Local Time, and Map)** are shown by default. You can optionally add `&show=...` to choose specific blocks (comma-separated, in any order):

- **All widgets (default when `show` is omitted):**
  ```text
  https://<your-github-username>.github.io/irl-hud-overlay/?key=YOUR_PULL_KEY
  ```
- **Speed + Map (single stat full width above map):**
  ```text
  https://<your-github-username>.github.io/irl-hud-overlay/?key=YOUR_PULL_KEY&show=speed,map
  ```
  ![Speed and Map](../screenshots/speed-map.png)
- **Single stat without map (compact width):**
  ```text
  https://<your-github-username>.github.io/irl-hud-overlay/?key=YOUR_PULL_KEY&show=speed
  ```
  ![Single Stat Without Map](../screenshots/speed-only.png)
- **Speed + Elevation (two blocks, no map):**
  ```text
  https://<your-github-username>.github.io/irl-hud-overlay/?key=YOUR_PULL_KEY&show=speed,elevation
  ```
- **Map only:**
  ```text
  https://<your-github-username>.github.io/irl-hud-overlay/?key=YOUR_PULL_KEY&show=map
  ```

Supported widget names in `show=`: `speed`, `distance`, `elevation` (alias: `altitude`), `clock` (alias: `time`), `map`.

In **PRISM Live** (or another streaming app), add a **Web / URL** overlay source, paste your generated URL, and position it on your canvas.

## How to Use During a Stream
1. **Before going live:** Open the **RealtimeIRL** app on your phone and turn **ON** broadcasting/tracking. Without active broadcasting in the app, live telemetry and map data will not appear on the overlay.
2. **After finishing your stream:** Remember to turn **OFF** broadcasting in the **RealtimeIRL** app so GPS tracking does not drain your phone's battery in the background.

> **Privacy Note:** Do not show your full URL containing your `Pull Key` on stream or share it publicly—anyone with the link can view your live location and stats while tracking is active.
